import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  EyeOff,
  Globe,
  Layers,
  LayoutGrid,
  Megaphone,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  Square,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isAdminUser,
  OperationType,
  signInWithGoogle,
} from './firebase';
import { CURATED_BHAJANS } from './data/curatedBhajans';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { BhajanReader } from './components/BhajanReader';
import { PublishModal } from './components/PublishModal';
import { Footer } from './components/Footer';
import { LanguageSelector } from './components/LanguageSelector';
import { LogoEditorModal } from './components/LogoEditorModal';
import { AiDevotionalStudio } from './components/AiDevotionalStudio';
import { BhagavadGitaTab } from './components/BhagavadGitaTab';
import { ItihasasEpicsTab } from './components/ItihasasEpicsTab';
import { SacredScripturesTab } from './components/SacredScripturesTab';
import { VrathamPoojaTab } from './components/VrathamPoojaTab';
import { DoshaNivaranaTab } from './components/DoshaNivaranaTab';
import { TeerthayatraTab } from './components/TeerthayatraTab';
import { VastuShastraTab } from './components/VastuShastraTab';
import { DeitiesDirectoryTab } from './components/DeitiesDirectoryTab';
import { MukotiDevataluTab } from './components/MukotiDevataluTab';
import { BHAGAVAD_GITA_SHLOKAS } from './data/bhagavadGitaData';
import { getDeityArtwork } from './data/sacredArtwork';
import { getFontCssFamily } from './components/TypographyControls';
import { FollowControl } from './components/FollowControl';
import { HomeCommentsModal } from './components/HomeCommentsModal';
import { RatingModal } from './components/RatingModal';
import {
  FloatingSoundControl,
  SacredSoundBar,
} from './components/SacredSoundBar';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineStatusBanner } from './components/OfflineStatusBanner';
import { AppSettingsPanel } from './components/AppSettingsPanel';
import {
  OwnerSiteControlModal,
  type OwnerSiteUpdatePayload,
} from './components/OwnerSiteControlModal';
import {
  BhajanCardHeaderControls,
  DEFAULT_READING_SCALE,
  MAX_READING_SCALE,
  MIN_READING_SCALE,
} from './components/BhajanCardHeaderControls';
import { SmartSanctuarySearch } from './components/SmartSanctuarySearch';
import {
  cacheCommunityBhajansSnapshot,
  hydrateBhajansFromCacheStorage,
  loadCachedOfflineBhajans,
  recordVisitedBhajan,
  refreshWebpageCachesAndReload,
  warmDevotionalOfflineCache,
} from './pwa/offlineLibrary';
import { sacredSoundEngine } from './audio/sacredSoundEngine';
import { ragaPreviewSynth } from './audio/ragaPreviewSynth';
import {
  getLanguageOption,
  getTranslations,
  INDIAN_LANGUAGES,
  type LanguageCode,
} from './i18n/translations';
import { getExtendedTranslations } from './i18n/extendedTranslations';
import { getAiStudioCopy } from './i18n/aiStudioTranslations';
import { getHomeCopy } from './i18n/homeTranslations';
import { getWellnessAndReaderCopy } from './i18n/wellnessAndReaderTranslations';
import { VALID_THEME_COLORS, type ThemeColorId } from './themes';
import { SacredBackgroundMotifs } from './components/SacredBackgroundMotifs';
import {
  getDefaultVisualizerForSound,
  SacredBackgroundVisualizer,
  VALID_VISUALIZER_MODES,
  type VisualizerMode,
} from './components/SacredSoundVisualizer';
import {
  DEFAULT_BG_VISUALIZER_SETTINGS,
  VisualizerSettingsPanel,
  type BackgroundVisualizerSettings,
} from './components/VisualizerSettingsPanel';
import { ThemeMotifPopover } from './components/ThemeMotifPopover';
import { VedicMedicineTab } from './components/VedicMedicineTab';
import { YogaMudrasTab } from './components/YogaMudrasTab';
import { RasiPhalaluTab } from './components/RasiPhalaluTab';
import { KundaliMatchingTab } from './components/KundaliMatchingTab';
import { SacredVisualizerStudio } from './components/visualizer';
import { PlaylistsTab } from './components/PlaylistsTab';
import { GlobalReadAloudBar } from './components/GlobalReadAloudBar';
import { WebpageLanguageTranslator } from './components/WebpageLanguageTranslator';
import {
  sacredSpeechReader,
  VOICE_PERSONA_OPTIONS,
  type SpeechReaderSnapshot,
} from './utils/sacredSpeechReader';
import {
  getSavedSacredBgSelection,
  saveSacredBgSelection,
} from './data/sacredBackgroundIcons';
import {
  DEITY_SACRED_IDENTITIES,
  DeitySacredIcon,
} from './data/deitySacredSymbols';
import {
  getClassicalMusicMeta,
  getRagaInfoForInstrument,
} from './data/classicalMusicMeta';
import {
  BLUEPRINT_LIMITS,
  CATEGORIES,
  DEFAULT_LOGO_URL,
  DEFAULT_SITE_BRANDING,
  DEFAULT_SITE_PUBLISH_STATE,
  DEFAULT_TYPOGRAPHY_PREFS,
  DEITIES,
  MOOD_GROUPS,
  MOODS,
  PLAYLIST_THEME_SPECS,
  STARTER_PLAYLIST_TEMPLATES,
  normalizeSoundPreset,
  type Bhajan,
  type BhajanCategory,
  type BhajanFormInput,
  type BhajanPlaylist,
  type Deity,
  type DevotionalMood,
  type HomeComment,
  type LogoShape,
  type LogoSize,
  type MoodGroupId,
  type NavSection,
  type PlaylistTheme,
  type PublicStats,
  type SacredBgSelection,
  type SiteBranding,
  type SitePublishState,
  type SiteVisibility,
  type SoundPreset,
  type TranslatedPageItem,
  type TypographyPrefs,
  type UserRating,
} from './types';

const LOCAL_SAVED_KEY = 'onlydevotional9_saved_slugs_v1';
const LOCAL_PLAYLISTS_KEY = 'onlydevotional9_playlists_v1';
const LOCAL_THEME_KEY = 'onlydevotional9_theme_v1';
const LOCAL_THEME_COLOR_KEY = 'onlydevotional9_theme_color_v1';
const LOCAL_LANG_KEY = 'onlydevotional9_lang_v1';
const LOCAL_SOUND_KEY = 'onlydevotional9_sound_preset_v1';
const LOCAL_VOLUME_KEY = 'onlydevotional9_sound_volume_v1';
const LOCAL_BPM_KEY = 'onlydevotional9_sound_bpm_v1';
const LOCAL_TYPOGRAPHY_KEY = 'onlydevotional9_typography_v1';
const LOCAL_CUSTOM_BRANDING_KEY = 'onlydevotional9_custom_profile_logo_v2';
const LOCAL_READING_FOCUS_KEY = 'onlydevotional9_reading_focus_v1';
const LOCAL_VISUALIZER_MODE_KEY = 'onlydevotional9_visualizer_mode_v1';
const LOCAL_BG_VISUALIZER_KEY = 'onlydevotional9_bg_visualizer_enabled_v1';
const LOCAL_BG_VISUALIZER_SETTINGS_KEY = 'onlydevotional9_bg_visualizer_settings_v1';

const VALID_LOGO_SHAPES = new Set<LogoShape>(['clean', 'circle', 'rounded']);
const VALID_LOGO_SIZES = new Set<LogoSize>(['sm', 'md', 'lg']);
const VALID_PLAYLIST_THEMES = new Set<PlaylistTheme>([
  'morning-chants',
  'evening-aarti',
  'meditation-music',
  'festival-special',
  'deity-devotion',
  'custom',
]);

function buildDefaultGuestPlaylists(): BhajanPlaylist[] {
  const now = Date.now();
  return STARTER_PLAYLIST_TEMPLATES.map((tpl, idx) => ({
    id: tpl.id,
    name: tpl.name,
    description: tpl.description,
    theme: tpl.theme,
    preferredSound: tpl.preferredSound,
    bhajanIds: [],
    ownerUid: 'guest',
    createdAtMs: now - (STARTER_PLAYLIST_TEMPLATES.length - idx) * 1000,
    updatedAtMs: now - (STARTER_PLAYLIST_TEMPLATES.length - idx) * 1000,
  }));
}

function sanitizeBhajanIdList(ids: string[]): string[] {
  const seen = new Set<string>();
  const clean: string[] = [];
  for (const raw of ids) {
    if (typeof raw !== 'string') continue;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 128 || seen.has(trimmed)) continue;
    seen.add(trimmed);
    clean.push(trimmed);
    if (clean.length >= BLUEPRINT_LIMITS.playlistMaxItems) break;
  }
  return clean;
}

function makeSafeSlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base || 'bhajan'}-${suffix}`;
}

interface PrivateFollowerState {
  isFollowing: boolean;
  notificationsEnabled: boolean;
  followedAt: Timestamp | null;
}

const EMPTY_PUBLIC_STATS: PublicStats = {
  followerCount: 0,
  likeCount: 0,
  ratingSum: 0,
  ratingCount: 0,
};

export default function App() {
  // Auth & Firestore live state
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [communityBhajans, setCommunityBhajans] = useState<Bhajan[]>([]);
  const [cachedOfflineBhajans, setCachedOfflineBhajans] = useState<Bhajan[]>(() =>
    loadCachedOfflineBhajans()
  );
  const [loadingPublic, setLoadingPublic] = useState(true);

  // Public non-PII aggregate stats (followers, likes, ratings)
  const [publicStats, setPublicStats] = useState<PublicStats>(EMPTY_PUBLIC_STATS);

  // Strictly private per-user follower, like & rating state (zero PII exposed publicly)
  const [privateFollow, setPrivateFollow] = useState<PrivateFollowerState>({
    isFollowing: false,
    notificationsEnabled: false,
    followedAt: null,
  });
  const [followBusy, setFollowBusy] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeBusy, setLikeBusy] = useState(false);
  const [userRating, setUserRating] = useState<UserRating | null>(null);

  // Public Home page community comments
  const [homeComments, setHomeComments] = useState<HomeComment[]>([]);
  const [commentsOpen, setCommentsOpen] = useState(false);

  // Website Rating Modal & Exit-Intent (Every visit before closing)
  const [ratingOpen, setRatingOpen] = useState(false);
  const [ratingIsExitPrompt, setRatingIsExitPrompt] = useState(false);
  const [ratedThisSession, setRatedThisSession] = useState(false);
  const exitPromptShownRef = useRef(false);
  const hasInteractedRef = useRef(false);

  // Cross-tab temple target (Dosha Nivarana / Search -> Teerthayatra), Deity deep-link & Global Instant Search
  const [teerthayatraTempleId, setTeerthayatraTempleId] = useState<string | null>(null);
  const [selectedDirectoryDeity, setSelectedDirectoryDeity] = useState<Deity | null>(null);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  // Quick-access Bhajan card & reader reading scale (85% - 150%, synced instantly)
  const [bhajanReadingScale, setBhajanReadingScale] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem('onlydevotional9_bhajan_reading_scale'));
      if (!Number.isNaN(saved) && saved >= MIN_READING_SCALE && saved <= MAX_READING_SCALE) {
        return saved;
      }
    } catch {
      // ignore
    }
    return DEFAULT_READING_SCALE;
  });

  const handleChangeBhajanReadingScale = (next: number) => {
    const clamped = Math.max(MIN_READING_SCALE, Math.min(MAX_READING_SCALE, Math.round(next)));
    setBhajanReadingScale(clamped);
    try {
      localStorage.setItem('onlydevotional9_bhajan_reading_scale', String(clamped));
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const handleGlobalShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setGlobalSearchOpen((open) => !open);
      } else if (e.key === 'Escape' && globalSearchOpen) {
        setGlobalSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalShortcut);
    return () => window.removeEventListener('keydown', handleGlobalShortcut);
  }, [globalSearchOpen]);

  // Owner-managed live webpage publish, refresh & visibility state (/sitePublish/live)
  const [sitePublishState, setSitePublishState] = useState<SitePublishState>(
    DEFAULT_SITE_PUBLISH_STATE
  );
  const [ownerControlOpen, setOwnerControlOpen] = useState(false);
  const [remoteUpdateAvailable, setRemoteUpdateAvailable] = useState(false);
  const [dismissedAnnouncement, setDismissedAnnouncement] = useState<string>('');
  const sitePublishExistsRef = useRef(false);
  const sitePublishedAtRef = useRef<Timestamp | null>(null);
  const initialRefreshNonceRef = useRef<number | null>(null);

  useEffect(() => {
    const handleMapsQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleMapsQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleMapsQuota);
  }, []);

  // Typography & Text Style Customizer state
  const [typographyPrefs, setTypographyPrefs] = useState<TypographyPrefs>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_TYPOGRAPHY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<TypographyPrefs>;
        return {
          fontStyle: parsed.fontStyle || DEFAULT_TYPOGRAPHY_PREFS.fontStyle,
          bold: Boolean(parsed.bold),
          italic: Boolean(parsed.italic),
          underline: Boolean(parsed.underline),
          fontColor:
            typeof parsed.fontColor === 'string' && parsed.fontColor.trim()
              ? parsed.fontColor
              : DEFAULT_TYPOGRAPHY_PREFS.fontColor,
          fontScale:
            typeof parsed.fontScale === 'number' &&
            !Number.isNaN(parsed.fontScale) &&
            parsed.fontScale >= 85 &&
            parsed.fontScale <= 135
              ? parsed.fontScale
              : DEFAULT_TYPOGRAPHY_PREFS.fontScale,
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_TYPOGRAPHY_PREFS;
  });

  // Language & translation state (All Indian Languages + English)
  const [language, setLanguage] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_LANG_KEY) as LanguageCode | null;
      if (saved && INDIAN_LANGUAGES.some((l) => l.code === saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const t = useMemo(() => getTranslations(language), [language]);
  const ext = useMemo(() => getExtendedTranslations(language), [language]);
  const aiCopy = useMemo(() => getAiStudioCopy(language), [language]);
  const homeCopy = useMemo(() => getHomeCopy(language), [language]);
  const wCopy = useMemo(() => getWellnessAndReaderCopy(language), [language]);
  const langOption = useMemo(() => getLanguageOption(language), [language]);

  // Enhanced Focus Reading mode + global speech reader state
  const [readingFocus, setReadingFocus] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LOCAL_READING_FOCUS_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );
  const [ragaPreviewSnap, setRagaPreviewSnap] = useState<{
    isPlaying: boolean;
    rasa?: string;
  }>({ isPlaying: false });

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  useEffect(() => {
    return ragaPreviewSynth.subscribe((next) => setRagaPreviewSnap(next));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('reading-focus-mode', readingFocus);
    try {
      localStorage.setItem(LOCAL_READING_FOCUS_KEY, String(readingFocus));
    } catch {
      // ignore storage errors
    }
  }, [readingFocus]);

  // Webpage catalog translation map (bhajan titles, subtitles & opening verses in selected Indian language)
  const [pageTranslations, setPageTranslations] = useState<
    Record<string, TranslatedPageItem>
  >({});
  const [translatingPage, setTranslatingPage] = useState(false);

  // Navigation & reader state (starts on dedicated Home page)
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedBhajanId, setSelectedBhajanId] = useState<string | null>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('bhajan');
  });

  // Filters & workspace preferences
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDeity, setSelectedDeity] = useState<Deity | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<BhajanCategory | 'All'>('All');
  const [libraryGroupByGod, setLibraryGroupByGod] = useState(true);

  // Theme (Paper Light / Sandhya Evening Dark + 10 Devotional Palettes + Sacred Background Motifs)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LOCAL_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [themeColor, setThemeColor] = useState<ThemeColorId>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_THEME_COLOR_KEY) as ThemeColorId | null;
      if (saved && VALID_THEME_COLORS.has(saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'saffron';
  });
  const [sacredBg, setSacredBg] = useState<SacredBgSelection>(() =>
    getSavedSacredBgSelection()
  );

  // Selected sacred sound visualizer & automatic webpage-background visualizer while music plays
  const [visualizerMode, setVisualizerMode] = useState<VisualizerMode>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_VISUALIZER_MODE_KEY) as VisualizerMode | null;
      if (saved && VALID_VISUALIZER_MODES.has(saved)) {
        return saved;
      }
      const savedSound = localStorage.getItem(LOCAL_SOUND_KEY);
      if (savedSound) {
        return getDefaultVisualizerForSound(normalizeSoundPreset(savedSound));
      }
    } catch {
      // ignore storage errors
    }
    return getDefaultVisualizerForSound('om');
  });
  const [bgVisualizerEnabled, setBgVisualizerEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_BG_VISUALIZER_KEY);
      if (saved === 'false') return false;
    } catch {
      // ignore storage errors
    }
    return true;
  });
  const [bgVisualizerSettings, setBgVisualizerSettings] =
    useState<BackgroundVisualizerSettings>(() => {
      try {
        const raw = localStorage.getItem(LOCAL_BG_VISUALIZER_SETTINGS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<BackgroundVisualizerSettings>;
          return {
            intensity:
              typeof parsed.intensity === 'number' && !Number.isNaN(parsed.intensity)
                ? Math.max(15, Math.min(100, Math.round(parsed.intensity)))
                : DEFAULT_BG_VISUALIZER_SETTINGS.intensity,
            particleDensity:
              typeof parsed.particleDensity === 'number' && !Number.isNaN(parsed.particleDensity)
                ? Math.max(0, Math.min(100, Math.round(parsed.particleDensity)))
                : DEFAULT_BG_VISUALIZER_SETTINGS.particleDensity,
            colorTransitionSpeed:
              typeof parsed.colorTransitionSpeed === 'number' &&
              !Number.isNaN(parsed.colorTransitionSpeed)
                ? Math.max(0, Math.min(100, Math.round(parsed.colorTransitionSpeed)))
                : DEFAULT_BG_VISUALIZER_SETTINGS.colorTransitionSpeed,
          };
        }
      } catch {
        // ignore storage errors
      }
      return DEFAULT_BG_VISUALIZER_SETTINGS;
    });
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_VISUALIZER_MODE_KEY, visualizerMode);
    } catch {
      // ignore storage errors
    }
  }, [visualizerMode]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_BG_VISUALIZER_KEY, String(bgVisualizerEnabled));
    } catch {
      // ignore storage errors
    }
  }, [bgVisualizerEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(
        LOCAL_BG_VISUALIZER_SETTINGS_KEY,
        JSON.stringify(bgVisualizerSettings)
      );
    } catch {
      // ignore storage errors
    }
  }, [bgVisualizerSettings]);
  const [sacredPickerOpenSignal, setSacredPickerOpenSignal] = useState(0);

  const handleChangeSacredBg = (next: SacredBgSelection) => {
    setSacredBg(next);
    saveSacredBgSelection(next);
  };

  // Saved bookmarks (Firestore for verified signed-in users, localStorage for guests)
  const [guestSavedIds, setGuestSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_SAVED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });
  const [cloudSavedIds, setCloudSavedIds] = useState<string[]>([]);

  // User Bhajan Playlists (Firestore for verified signed-in users, localStorage for guests)
  const [guestPlaylists, setGuestPlaylists] = useState<BhajanPlaylist[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_PLAYLISTS_KEY);
      if (!raw) return buildDefaultGuestPlaylists();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return buildDefaultGuestPlaylists();
      return parsed
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
        .map((item) => ({
          id: typeof item.id === 'string' && item.id.trim() ? item.id.trim() : makeSafeSlug('playlist'),
          name: typeof item.name === 'string' && item.name.trim() ? item.name.trim().slice(0, BLUEPRINT_LIMITS.playlistName.max) : 'Untitled Playlist',
          description: typeof item.description === 'string' ? item.description.slice(0, BLUEPRINT_LIMITS.playlistDescription.max) : '',
          theme: VALID_PLAYLIST_THEMES.has(item.theme as PlaylistTheme) ? (item.theme as PlaylistTheme) : 'custom',
          preferredSound: normalizeSoundPreset(item.preferredSound),
          bhajanIds: Array.isArray(item.bhajanIds) ? sanitizeBhajanIdList(item.bhajanIds as string[]) : [],
          ownerUid: 'guest',
          createdAtMs: typeof item.createdAtMs === 'number' ? item.createdAtMs : Date.now(),
          updatedAtMs: typeof item.updatedAtMs === 'number' ? item.updatedAtMs : Date.now(),
        }));
    } catch {
      return buildDefaultGuestPlaylists();
    }
  });
  const [cloudPlaylists, setCloudPlaylists] = useState<BhajanPlaylist[]>([]);

  // Publish modal & AI draft state
  const [publishOpen, setPublishOpen] = useState(false);
  const [editingBhajan, setEditingBhajan] = useState<Bhajan | null>(null);
  const [aiDraft, setAiDraft] = useState<BhajanFormInput | null>(null);
  const [selectedMoodGroup, setSelectedMoodGroup] = useState<'all' | MoodGroupId>('all');
  const [collectionsSearchQuery, setCollectionsSearchQuery] = useState('');
  const [savedSearchQuery, setSavedSearchQuery] = useState('');

  // Profile & Owner Site Branding Logo state (hydrates any saved local profile logo immediately)
  const [branding, setBranding] = useState<SiteBranding>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_CUSTOM_BRANDING_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SiteBranding>;
        if (typeof parsed.logoUrl === 'string' && parsed.logoUrl.trim()) {
          const rawUrl = parsed.logoUrl.trim();
          const isLegacyOpaque =
            rawUrl === '/brand-logo.svg' ||
            rawUrl.startsWith('/assets/aistudio/') ||
            rawUrl.startsWith('data:image/jpeg');
          const cleanLogo = isLegacyOpaque ? DEFAULT_LOGO_URL : rawUrl;
          return {
            logoUrl: cleanLogo,
            brandHandle: parsed.brandHandle || DEFAULT_SITE_BRANDING.brandHandle,
            tagline: parsed.tagline ?? DEFAULT_SITE_BRANDING.tagline,
            logoShape: VALID_LOGO_SHAPES.has(parsed.logoShape as LogoShape)
              ? (parsed.logoShape as LogoShape)
              : DEFAULT_SITE_BRANDING.logoShape,
            logoSize: VALID_LOGO_SIZES.has(parsed.logoSize as LogoSize)
              ? (parsed.logoSize as LogoSize)
              : DEFAULT_SITE_BRANDING.logoSize,
            defaultSound: normalizeSoundPreset(parsed.defaultSound),
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SITE_BRANDING;
  });
  const [logoEditorOpen, setLogoEditorOpen] = useState(false);

  // Sacred Background Sound & Indian Classical Solo Instruments state
  const [hasCustomSoundChoice, setHasCustomSoundChoice] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(LOCAL_SOUND_KEY));
    } catch {
      return false;
    }
  });
  const [soundPreset, setSoundPreset] = useState<SoundPreset>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_SOUND_KEY);
      if (saved) {
        return normalizeSoundPreset(saved);
      }
    } catch {
      // ignore storage errors
    }
    return 'om';
  });
  const [soundVolume, setSoundVolume] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_VOLUME_KEY);
      if (raw !== null) {
        const parsed = Number(raw);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return 0.35;
  });
  const [soundBpm, setSoundBpm] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_BPM_KEY);
      if (raw !== null) {
        const parsed = Number(raw);
        if (!Number.isNaN(parsed) && parsed >= 52 && parsed <= 136) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return 82;
  });
  const [isSoundPlaying, setIsSoundPlaying] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const userPausedSoundRef = useRef(false);
  const soundPresetRef = useRef<SoundPreset>(soundPreset);
  soundPresetRef.current = soundPreset;
  const soundBpmRef = useRef<number>(soundBpm);
  soundBpmRef.current = soundBpm;

  const isOwner = isAdminUser(user);

  const libraryRef = useRef<HTMLDivElement | null>(null);

  // Sync HTML lang & dir (RTL support for Arabic, Persian, Hebrew, Urdu), localized title, persist language, and stop stale-language speech
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = getLanguageOption(language).rtl ? 'rtl' : 'ltr';
    document.title = `${ext.siteName} — ${ext.sanatanaDharma} | ${t.heroHeadline}`;
    const snap = sacredSpeechReader.getSnapshot();
    if (snap.isActive && snap.language !== language) {
      sacredSpeechReader.stop();
    }
    try {
      localStorage.setItem(LOCAL_LANG_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language, ext.siteName, ext.sanatanaDharma, t.heroHeadline]);

  // Sync dark mode class, browser theme-color, & persistence on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', darkMode ? '#141210' : '#B53708');
    }
    try {
      localStorage.setItem(LOCAL_THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage failure
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeColor);
    try {
      localStorage.setItem(LOCAL_THEME_COLOR_KEY, themeColor);
    } catch {
      // ignore storage failure
    }
  }, [themeColor]);

  // Persist user typography, font size & color preferences + apply root webpage font size
  useEffect(() => {
    const scale =
      typeof typographyPrefs.fontScale === 'number' && !Number.isNaN(typographyPrefs.fontScale)
        ? Math.max(85, Math.min(135, typographyPrefs.fontScale))
        : 100;
    document.documentElement.style.fontSize = `${scale}%`;
    try {
      localStorage.setItem(LOCAL_TYPOGRAPHY_KEY, JSON.stringify(typographyPrefs));
    } catch {
      // ignore storage failure
    }
  }, [typographyPrefs]);

  // Exit-intent & before-closing rating prompt (reminds unrated visitors each visit)
  useEffect(() => {
    const markInteracted = () => {
      hasInteractedRef.current = true;
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (
        e.clientY <= 6 &&
        !ratedThisSession &&
        !exitPromptShownRef.current &&
        !ratingOpen
      ) {
        exitPromptShownRef.current = true;
        setRatingIsExitPrompt(true);
        setRatingOpen(true);
      }
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!ratedThisSession && hasInteractedRef.current) {
        e.preventDefault();
        e.returnValue = '';
        if (!ratingOpen) {
          exitPromptShownRef.current = true;
          setRatingIsExitPrompt(true);
          setRatingOpen(true);
        }
      }
    };

    window.addEventListener('pointerdown', markInteracted, { passive: true });
    window.addEventListener('keydown', markInteracted, { passive: true });
    window.addEventListener('scroll', markInteracted, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('pointerdown', markInteracted);
      window.removeEventListener('keydown', markInteracted);
      window.removeEventListener('scroll', markInteracted);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [ratedThisSession, ratingOpen]);

  // Listen for Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Listen for live public Firestore bhajans
  useEffect(() => {
    const path = 'bhajans';
    const q = query(collection(db, path), where('isPublic', '==', true));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: Bhajan[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const createdAtMs =
            data.createdAt && typeof data.createdAt.toMillis === 'function'
              ? data.createdAt.toMillis()
              : Date.now();
          const updatedAtMs =
            data.updatedAt && typeof data.updatedAt.toMillis === 'function'
              ? data.updatedAt.toMillis()
              : createdAtMs;
          items.push({
            id: docSnap.id,
            title: String(data.title || ''),
            subtitle: String(data.subtitle || ''),
            deity: (DEITIES.includes(data.deity) ? data.deity : 'Universal') as Deity,
            category: (CATEGORIES.includes(data.category)
              ? data.category
              : 'Bhajan') as BhajanCategory,
            language: String(data.language || 'Hindi'),
            mood: (MOODS.includes(data.mood)
              ? data.mood
              : 'Soul-Touching') as DevotionalMood,
            poet: String(data.poet || 'Traditional'),
            openingVerse: String(data.openingVerse || ''),
            lyricsOriginal: String(data.lyricsOriginal || ''),
            lyricsTransliteration: String(data.lyricsTransliteration || ''),
            meaning: String(data.meaning || ''),
            readTimeMinutes: Number(data.readTimeMinutes || 3),
            featured: Boolean(data.featured),
            isPublic: Boolean(data.isPublic),
            authorUid: String(data.authorUid || ''),
            authorName: String(data.authorName || '@OnlyDevotional9'),
            createdAtMs,
            updatedAtMs,
            source: 'community',
          });
        });
        items.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setCommunityBhajans(items);
        setLoadingPublic(false);
        if (items.length > 0) {
          cacheCommunityBhajansSnapshot(items);
        }
      },
      (error) => {
        setLoadingPublic(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
    return () => unsubscribe();
  }, []);

  // Listen for non-PII public aggregate engagement stats (followers, likes, ratings)
  useEffect(() => {
    const path = 'publicStats/engagement';
    const statsRef = doc(db, 'publicStats', 'engagement');
    const unsubscribe = onSnapshot(
      statsRef,
      (docSnap) => {
        if (!docSnap.exists()) {
          setPublicStats(EMPTY_PUBLIC_STATS);
          return;
        }
        const data = docSnap.data();
        setPublicStats({
          followerCount: Math.max(0, Number(data.followerCount || 0)),
          likeCount: Math.max(0, Number(data.likeCount || 0)),
          ratingSum: Math.max(0, Number(data.ratingSum || 0)),
          ratingCount: Math.max(0, Number(data.ratingCount || 0)),
        });
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, path);
      }
    );
    return () => unsubscribe();
  }, []);

  // Listen for strictly private per-user follow, like, and rating docs (auth-gated)
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setPrivateFollow({
        isFollowing: false,
        notificationsEnabled: false,
        followedAt: null,
      });
      setIsLiked(false);
      setUserRating(null);
      return;
    }

    const followPath = `followers/${user.uid}`;
    const unsubFollow = onSnapshot(
      doc(db, 'followers', user.uid),
      (snap) => {
        if (!snap.exists()) {
          setPrivateFollow({
            isFollowing: false,
            notificationsEnabled: false,
            followedAt: null,
          });
          return;
        }
        const data = snap.data();
        setPrivateFollow({
          isFollowing: true,
          notificationsEnabled: Boolean(data.notificationsEnabled),
          followedAt: (data.followedAt as Timestamp) || null,
        });
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, followPath);
      }
    );

    const likePath = `likes/${user.uid}`;
    const unsubLike = onSnapshot(
      doc(db, 'likes', user.uid),
      (snap) => {
        setIsLiked(snap.exists());
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, likePath);
      }
    );

    const ratingPath = `ratings/${user.uid}`;
    const unsubRating = onSnapshot(
      doc(db, 'ratings', user.uid),
      (snap) => {
        if (!snap.exists()) {
          setUserRating(null);
          return;
        }
        const data = snap.data();
        setUserRating({
          stars: Number(data.stars || 5),
          comment: String(data.comment || ''),
          createdAtMs:
            data.createdAt && typeof data.createdAt.toMillis === 'function'
              ? data.createdAt.toMillis()
              : Date.now(),
          updatedAtMs:
            data.updatedAt && typeof data.updatedAt.toMillis === 'function'
              ? data.updatedAt.toMillis()
              : Date.now(),
        });
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, ratingPath);
      }
    );

    return () => {
      unsubFollow();
      unsubLike();
      unsubRating();
    };
  }, [authReady, user]);

  // Listen for live public Home page community comments
  useEffect(() => {
    const path = 'homeComments';
    const q = query(collection(db, path), where('isPublic', '==', true));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: HomeComment[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const createdAtMs =
            data.createdAt && typeof data.createdAt.toMillis === 'function'
              ? data.createdAt.toMillis()
              : Date.now();
          list.push({
            id: docSnap.id,
            authorUid: String(data.authorUid || ''),
            authorName: String(data.authorName || 'Devotee'),
            message: String(data.message || ''),
            isPublic: Boolean(data.isPublic),
            createdAtMs,
          });
        });
        list.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setHomeComments(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
    return () => unsubscribe();
  }, []);

  // Listen for owner-managed public site branding & logo settings
  useEffect(() => {
    const path = 'settings';
    const q = query(collection(db, path), where('isPublic', '==', true));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        let found: SiteBranding | null = null;
        snapshot.forEach((docSnap) => {
          if (docSnap.id === 'branding') {
            const data = docSnap.data();
            const logoShape = VALID_LOGO_SHAPES.has(data.logoShape)
              ? (data.logoShape as LogoShape)
              : 'circle';
            const logoSize = VALID_LOGO_SIZES.has(data.logoSize)
              ? (data.logoSize as LogoSize)
              : 'md';
            const defaultSound = normalizeSoundPreset(data.defaultSound);
            const rawFirestoreLogo =
              typeof data.logoUrl === 'string' ? data.logoUrl.trim() : '';
            const isLegacyOpaqueFirestoreLogo =
              !rawFirestoreLogo ||
              rawFirestoreLogo === '/brand-logo.svg' ||
              rawFirestoreLogo.startsWith('/assets/aistudio/') ||
              rawFirestoreLogo.startsWith('data:image/jpeg') ||
              rawFirestoreLogo.startsWith('data:image/webp');
            found = {
              logoUrl: isLegacyOpaqueFirestoreLogo
                ? DEFAULT_LOGO_URL
                : rawFirestoreLogo,
              brandHandle:
                typeof data.brandHandle === 'string' && data.brandHandle.trim().length > 0
                  ? data.brandHandle
                  : DEFAULT_SITE_BRANDING.brandHandle,
              tagline:
                typeof data.tagline === 'string'
                  ? data.tagline
                  : DEFAULT_SITE_BRANDING.tagline,
              logoShape,
              logoSize,
              defaultSound,
            };
          }
        });
        if (found) {
          setBranding(found);
          if (!hasCustomSoundChoice) {
            setSoundPreset((found as SiteBranding).defaultSound);
          }
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
    return () => unsubscribe();
  }, [hasCustomSoundChoice]);

  // Listen for owner-controlled webpage publication, announcement & live refresh state
  useEffect(() => {
    const path = 'sitePublish/live';
    const unsubscribe = onSnapshot(
      doc(db, 'sitePublish', 'live'),
      (docSnap) => {
        if (!docSnap.exists()) {
          sitePublishExistsRef.current = false;
          sitePublishedAtRef.current = null;
          setSitePublishState(DEFAULT_SITE_PUBLISH_STATE);
          if (initialRefreshNonceRef.current === null) {
            initialRefreshNonceRef.current = 0;
          }
          return;
        }

        const data = docSnap.data();
        sitePublishExistsRef.current = true;
        sitePublishedAtRef.current =
          data.publishedAt && typeof data.publishedAt.toMillis === 'function'
            ? (data.publishedAt as Timestamp)
            : null;

        const parsedVisibility: SiteVisibility =
          data.visibility === 'private' ? 'private' : 'public';
        const parsedNonce = Math.max(
          0,
          Math.min(100000000, Math.floor(Number(data.refreshNonce || 0)))
        );
        const updatedAtMs =
          data.updatedAt && typeof data.updatedAt.toMillis === 'function'
            ? data.updatedAt.toMillis()
            : 0;
        const publishedAtMs =
          data.publishedAt && typeof data.publishedAt.toMillis === 'function'
            ? data.publishedAt.toMillis()
            : updatedAtMs;

        setSitePublishState({
          visibility: parsedVisibility,
          announcement: typeof data.announcement === 'string' ? data.announcement : '',
          maintenanceNote:
            typeof data.maintenanceNote === 'string' && data.maintenanceNote.trim().length > 0
              ? data.maintenanceNote
              : DEFAULT_SITE_PUBLISH_STATE.maintenanceNote,
          releaseVersion:
            typeof data.releaseVersion === 'string' && data.releaseVersion.trim().length > 0
              ? data.releaseVersion
              : DEFAULT_SITE_PUBLISH_STATE.releaseVersion,
          refreshNonce: parsedNonce,
          updatedAtMs,
          publishedAtMs,
        });

        if (initialRefreshNonceRef.current === null) {
          initialRefreshNonceRef.current = parsedNonce;
        } else if (parsedNonce > initialRefreshNonceRef.current) {
          setRemoteUpdateAvailable(true);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, path);
      }
    );

    return () => unsubscribe();
  }, []);

  // Auto-play Om (or user's customized background sound) on page open,
  // with graceful first-interaction unlock if browser autoplay policy suspends AudioContext
  useEffect(() => {
    sacredSoundEngine.setVolume(soundVolume);
    let cancelled = false;
    let gestureAttached = false;

    const unlockOnGesture = () => {
      if (cancelled || userPausedSoundRef.current) {
        cleanupListeners();
        return;
      }
      const targetPreset = soundPresetRef.current;
      if (targetPreset === 'off') {
        cleanupListeners();
        return;
      }
      void sacredSoundEngine.play(targetPreset, soundBpmRef.current).then((started) => {
        if (!cancelled && started) {
          setIsSoundPlaying(true);
          setAwaitingGesture(false);
          cleanupListeners();
        }
      });
    };

    const cleanupListeners = () => {
      if (gestureAttached) {
        window.removeEventListener('pointerdown', unlockOnGesture, true);
        window.removeEventListener('keydown', unlockOnGesture, true);
        gestureAttached = false;
      }
    };

    const startInitialSound = async () => {
      if (soundPresetRef.current === 'off') {
        setIsSoundPlaying(false);
        setAwaitingGesture(false);
        return;
      }
      const started = await sacredSoundEngine.play(
        soundPresetRef.current,
        soundBpmRef.current
      );
      if (cancelled) return;
      if (started) {
        setIsSoundPlaying(true);
        setAwaitingGesture(false);
      } else {
        setIsSoundPlaying(false);
        setAwaitingGesture(true);
        window.addEventListener('pointerdown', unlockOnGesture, true);
        window.addEventListener('keydown', unlockOnGesture, true);
        gestureAttached = true;
      }
    };

    void startInitialSound();

    return () => {
      cancelled = true;
      cleanupListeners();
      sacredSoundEngine.stop();
    };
    // Run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Listen for private user bookmarks only when auth is ready and user is verified
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setCloudSavedIds([]);
      return;
    }
    const path = `users/${user.uid}/bookmarks`;
    const q = query(collection(db, path), where('ownerUid', '==', user.uid));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const slugs: string[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.bhajanSlug === 'string') {
            slugs.push(data.bhajanSlug);
          }
        });
        setCloudSavedIds(slugs);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
    return () => unsubscribe();
  }, [authReady, user]);

  // Listen for private user playlists only when auth is ready and user is verified
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      setCloudPlaylists([]);
      return;
    }
    const path = `users/${user.uid}/playlists`;
    const q = query(collection(db, path), where('ownerUid', '==', user.uid));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: BhajanPlaylist[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const createdAtMs =
            data.createdAt && typeof data.createdAt.toMillis === 'function'
              ? data.createdAt.toMillis()
              : Date.now();
          const updatedAtMs =
            data.updatedAt && typeof data.updatedAt.toMillis === 'function'
              ? data.updatedAt.toMillis()
              : createdAtMs;
          list.push({
            id: docSnap.id,
            name: String(data.name || 'Untitled Playlist').slice(0, BLUEPRINT_LIMITS.playlistName.max),
            description: String(data.description || '').slice(0, BLUEPRINT_LIMITS.playlistDescription.max),
            theme: VALID_PLAYLIST_THEMES.has(data.theme as PlaylistTheme)
              ? (data.theme as PlaylistTheme)
              : 'custom',
            preferredSound: normalizeSoundPreset(data.preferredSound),
            bhajanIds: Array.isArray(data.bhajanIds)
              ? sanitizeBhajanIdList(data.bhajanIds as string[])
              : [],
            ownerUid: String(data.ownerUid || user.uid),
            createdAtMs,
            updatedAtMs,
          });
        });
        list.sort((a, b) => a.createdAtMs - b.createdAtMs);
        setCloudPlaylists(list);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );
    return () => unsubscribe();
  }, [authReady, user]);

  // Sync browser back/forward button with ?bhajan= URL parameter
  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      setSelectedBhajanId(params.get('bhajan'));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Follow derived state (private user state + non-PII aggregate count)
  const isFollowing = privateFollow.isFollowing;
  const notificationsEnabled = privateFollow.notificationsEnabled;
  const followerCount = publicStats.followerCount;

  // Strictly private Follow / Unfollow handler with atomic publicStats sync
  const handleToggleFollow = async () => {
    setFollowBusy(true);
    try {
      let activeUser = user;
      if (!activeUser) {
        activeUser = await signInWithGoogle();
      }
      if (!activeUser || !activeUser.emailVerified) {
        return;
      }

      const followerRef = doc(db, 'followers', activeUser.uid);
      const statsRef = doc(db, 'publicStats', 'engagement');

      try {
        await runTransaction(db, async (tx) => {
          const [followerSnap, statsSnap] = await Promise.all([
            tx.get(followerRef),
            tx.get(statsRef),
          ]);

          if (followerSnap.exists()) {
            tx.delete(followerRef);
            if (statsSnap.exists()) {
              const current = Math.max(0, Number(statsSnap.data().followerCount || 0));
              if (current > 0) {
                tx.update(statsRef, {
                  followerCount: current - 1,
                  updatedAt: serverTimestamp(),
                });
              }
            }
          } else {
            tx.set(followerRef, {
              followerUid: activeUser!.uid,
              notificationsEnabled: true,
              followedAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            if (statsSnap.exists()) {
              const current = Math.max(0, Number(statsSnap.data().followerCount || 0));
              tx.update(statsRef, {
                followerCount: current + 1,
                updatedAt: serverTimestamp(),
              });
            } else {
              tx.set(statsRef, {
                followerCount: 1,
                likeCount: 0,
                ratingSum: 0,
                ratingCount: 0,
                isPublic: true,
                updatedAt: serverTimestamp(),
              });
            }
          }
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `followers/${activeUser.uid}`);
      }
    } finally {
      setFollowBusy(false);
    }
  };

  // YouTube-style Bell Notification Toggle (strips any legacy public fields cleanly)
  const handleToggleNotifications = async () => {
    if (!user || !user.emailVerified || !privateFollow.isFollowing) return;
    setFollowBusy(true);
    const followerPath = `followers/${user.uid}`;
    try {
      await setDoc(doc(db, 'followers', user.uid), {
        followerUid: user.uid,
        notificationsEnabled: !privateFollow.notificationsEnabled,
        followedAt: privateFollow.followedAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, followerPath);
    } finally {
      setFollowBusy(false);
    }
  };

  // Home Page Top-Corner Like Toggle (private like doc + atomic publicStats sync)
  const handleToggleLike = async () => {
    setLikeBusy(true);
    try {
      let activeUser = user;
      if (!activeUser) {
        activeUser = await signInWithGoogle();
      }
      if (!activeUser || !activeUser.emailVerified) {
        return;
      }

      const likeRef = doc(db, 'likes', activeUser.uid);
      const statsRef = doc(db, 'publicStats', 'engagement');

      try {
        await runTransaction(db, async (tx) => {
          const [likeSnap, statsSnap] = await Promise.all([
            tx.get(likeRef),
            tx.get(statsRef),
          ]);

          if (likeSnap.exists()) {
            tx.delete(likeRef);
            if (statsSnap.exists()) {
              const current = Math.max(0, Number(statsSnap.data().likeCount || 0));
              if (current > 0) {
                tx.update(statsRef, {
                  likeCount: current - 1,
                  updatedAt: serverTimestamp(),
                });
              }
            }
          } else {
            tx.set(likeRef, {
              userUid: activeUser!.uid,
              likedAt: serverTimestamp(),
            });
            if (statsSnap.exists()) {
              const current = Math.max(0, Number(statsSnap.data().likeCount || 0));
              tx.update(statsRef, {
                likeCount: current + 1,
                updatedAt: serverTimestamp(),
              });
            } else {
              tx.set(statsRef, {
                followerCount: 0,
                likeCount: 1,
                ratingSum: 0,
                ratingCount: 0,
                isPublic: true,
                updatedAt: serverTimestamp(),
              });
            }
          }
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `likes/${activeUser.uid}`);
      }
    } finally {
      setLikeBusy(false);
    }
  };

  // Home Page Community Comment Handlers
  const handleAddHomeComment = async (message: string) => {
    if (!user || !user.emailVerified) {
      throw new Error('Please sign in with Google to post a comment.');
    }
    const commentId = `hc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    const safeName = isAdminUser(user)
      ? '@OnlyDevotional9'
      : (user.displayName || 'Devotee').trim().slice(0, 80);

    try {
      await setDoc(doc(db, 'homeComments', commentId), {
        authorUid: user.uid,
        authorName: safeName,
        message: message.trim().slice(0, 600),
        isPublic: true,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `homeComments/${commentId}`);
      throw error;
    }
  };

  const handleDeleteHomeComment = async (commentId: string) => {
    try {
      await deleteDoc(doc(db, 'homeComments', commentId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `homeComments/${commentId}`);
    }
  };

  // Website 5-Star Rating Handler (private rating doc + atomic publicStats sync)
  const handleSubmitRating = async (stars: number, comment: string) => {
    const activeUser = auth.currentUser || user;
    if (!activeUser || !activeUser.emailVerified) {
      throw new Error('Please sign in with a verified Google account to submit your rating.');
    }

    const safeStars = Math.max(1, Math.min(5, Math.round(stars)));
    const safeComment = comment.trim().slice(0, 400);
    const ratingRef = doc(db, 'ratings', activeUser.uid);
    const statsRef = doc(db, 'publicStats', 'engagement');

    try {
      await runTransaction(db, async (tx) => {
        const [ratingSnap, statsSnap] = await Promise.all([
          tx.get(ratingRef),
          tx.get(statsRef),
        ]);

        if (ratingSnap.exists()) {
          const prevStars = Number(ratingSnap.data().stars || safeStars);
          tx.update(ratingRef, {
            stars: safeStars,
            comment: safeComment,
            updatedAt: serverTimestamp(),
          });
          if (statsSnap.exists()) {
            const currentSum = Math.max(0, Number(statsSnap.data().ratingSum || 0));
            const nextSum = Math.max(0, currentSum - prevStars + safeStars);
            tx.update(statsRef, {
              ratingSum: nextSum,
              updatedAt: serverTimestamp(),
            });
          } else {
            tx.set(statsRef, {
              followerCount: 0,
              likeCount: 0,
              ratingSum: safeStars,
              ratingCount: 1,
              isPublic: true,
              updatedAt: serverTimestamp(),
            });
          }
        } else {
          tx.set(ratingRef, {
            authorUid: activeUser.uid,
            stars: safeStars,
            comment: safeComment,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          if (statsSnap.exists()) {
            const currentSum = Math.max(0, Number(statsSnap.data().ratingSum || 0));
            const currentCount = Math.max(0, Number(statsSnap.data().ratingCount || 0));
            tx.update(statsRef, {
              ratingSum: currentSum + safeStars,
              ratingCount: currentCount + 1,
              updatedAt: serverTimestamp(),
            });
          } else {
            tx.set(statsRef, {
              followerCount: 0,
              likeCount: 0,
              ratingSum: safeStars,
              ratingCount: 1,
              isPublic: true,
              updatedAt: serverTimestamp(),
            });
          }
        }
      });
      setRatedThisSession(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `ratings/${activeUser.uid}`);
      throw error;
    }
  };

  // Hydrate previously visited bhajans stored in Workbox Cache Storage on mount
  useEffect(() => {
    let active = true;
    void hydrateBhajansFromCacheStorage().then((cached) => {
      if (!active || cached.length === 0) return;
      setCachedOfflineBhajans((prev) => {
        const merged = new Map<string, Bhajan>();
        for (const item of prev) merged.set(item.id, item);
        for (const item of cached) {
          if (!merged.has(item.id)) merged.set(item.id, item);
        }
        return Array.from(merged.values());
      });
    });
    return () => {
      active = false;
    };
  }, []);

  // Combine Firestore-published public bhajans + curated core library + cached visited bhajans (offline-ready)
  const allBhajans = useMemo<Bhajan[]>(() => {
    const seen = new Set<string>();
    const combined: Bhajan[] = [];
    for (const item of communityBhajans) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    for (const item of CURATED_BHAJANS) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    for (const item of cachedOfflineBhajans) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        combined.push(item);
      }
    }
    return combined;
  }, [communityBhajans, cachedOfflineBhajans]);

  // Translate webpage catalog titles, subtitles, and opening verses when an Indian language is selected
  useEffect(() => {
    if (language === 'en') {
      setPageTranslations({});
      setTranslatingPage(false);
      return;
    }

    let cancelled = false;
    const storageKey = `onlydevotional9_page_tr_v1::${language}`;
    let existingMap: Record<string, TranslatedPageItem> = {};
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, TranslatedPageItem>;
        if (parsed && typeof parsed === 'object') {
          existingMap = parsed;
          setPageTranslations(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }

    const bhajanSections = new Set([
      'home',
      'bhajans',
      'collections',
      'featured',
      'deities',
      'saved',
    ]);
    if (!bhajanSections.has(activeSection)) {
      setTranslatingPage(false);
      return;
    }

    const missing = allBhajans
      .filter((b) => !existingMap[b.id])
      .slice(0, 20)
      .map((b) => ({
        id: b.id,
        title: b.title,
        subtitle: b.subtitle,
        openingVerse: b.openingVerse,
      }));

    if (missing.length === 0) {
      setTranslatingPage(false);
      return;
    }

    setTranslatingPage(true);
    const runPageChunks = async () => {
      let merged: Record<string, TranslatedPageItem> = { ...existingMap };
      const chunkSize = 10;
      const chunks: typeof missing[] = [];
      for (let i = 0; i < missing.length; i += chunkSize) {
        chunks.push(missing.slice(i, i + chunkSize));
      }
      await Promise.all(
        chunks.map(async (chunk) => {
          if (cancelled) return;
          try {
            const res = await fetch('/api/translate-page', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ targetLanguage: language, items: chunk }),
            });
            if (!res.ok) return;
            const payload = (await res.json()) as {
              translations?: Record<string, TranslatedPageItem>;
            };
            if (cancelled) return;
            if (payload.translations && Object.keys(payload.translations).length > 0) {
              merged = { ...merged, ...payload.translations };
              setPageTranslations({ ...merged });
              try {
                localStorage.setItem(storageKey, JSON.stringify(merged));
              } catch {
                // ignore storage quota errors
              }
            }
          } catch {
            // ignore transient chunk error
          }
        })
      );
      if (!cancelled) setTranslatingPage(false);
    };

    void runPageChunks();

    return () => {
      cancelled = true;
    };
  }, [language, allBhajans, activeSection]);

  const getDisplayBhajan = (bhajan: Bhajan) => {
    const tr = language !== 'en' ? pageTranslations[bhajan.id] : undefined;
    return {
      title: tr?.title || bhajan.title,
      subtitle: tr?.subtitle || bhajan.subtitle,
      openingVerse: tr?.openingVerse || bhajan.openingVerse,
    };
  };

  const savedIdSet = useMemo(() => {
    if (user && user.emailVerified) {
      return new Set(cloudSavedIds);
    }
    return new Set(guestSavedIds);
  }, [user, cloudSavedIds, guestSavedIds]);

  const featuredBhajan = useMemo<Bhajan>(() => {
    const adminFeatured = communityBhajans.find((b) => b.featured);
    if (adminFeatured) return adminFeatured;
    return allBhajans.find((b) => b.featured) || allBhajans[0];
  }, [communityBhajans, allBhajans]);

  const selectedBhajan = useMemo<Bhajan | null>(() => {
    if (!selectedBhajanId) return null;
    return allBhajans.find((b) => b.id === selectedBhajanId) || null;
  }, [allBhajans, selectedBhajanId]);

  const filteredBhajans = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allBhajans.filter((item) => {
      if (selectedDeity !== 'All' && item.deity !== selectedDeity) return false;
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.deity.toLowerCase().includes(q) ||
        item.poet.toLowerCase().includes(q) ||
        item.language.toLowerCase().includes(q) ||
        item.openingVerse.toLowerCase().includes(q) ||
        item.lyricsTransliteration.toLowerCase().includes(q)
      );
    });
  }, [allBhajans, searchQuery, selectedDeity, selectedCategory]);

  const savedBhajans = useMemo(
    () => allBhajans.filter((b) => savedIdSet.has(b.id)),
    [allBhajans, savedIdSet]
  );

  // Automatically cache any opened bhajan in Workbox Cache Storage for offline revisiting
  useEffect(() => {
    if (!selectedBhajan) return;
    void recordVisitedBhajan(selectedBhajan, window.location.href);
    setCachedOfflineBhajans((prev) => {
      const rest = prev.filter((b) => b.id !== selectedBhajan.id);
      return [selectedBhajan, ...rest].slice(0, 100);
    });
  }, [selectedBhajan]);

  // Navigation helpers
  const openBhajan = (bhajan: Bhajan) => {
    setSelectedBhajanId(bhajan.id);
    const url = new URL(window.location.href);
    url.searchParams.set('bhajan', bhajan.id);
    window.history.pushState({}, '', url.toString());
    void recordVisitedBhajan(bhajan, url.toString());
  };

  const closeReader = () => {
    setSelectedBhajanId(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('bhajan');
    window.history.pushState({}, '', url.toString());
  };

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    if (selectedBhajanId) {
      closeReader();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreLibrary = () => {
    setActiveSection('library');
    libraryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectDeityFilter = (deity: Deity) => {
    setSelectedDeity(deity);
    setSelectedCategory('All');
    setSearchQuery('');
    setActiveSection('library');
    if (selectedBhajanId) {
      closeReader();
    }
    window.setTimeout(() => {
      libraryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  // Toggle bookmark
  const handleToggleSave = async (bhajan: Bhajan) => {
    if (user && user.emailVerified) {
      const bookmarkPath = `users/${user.uid}/bookmarks/${bhajan.id}`;
      const ref = doc(db, 'users', user.uid, 'bookmarks', bhajan.id);
      if (savedIdSet.has(bhajan.id)) {
        try {
          await deleteDoc(ref);
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, bookmarkPath);
        }
      } else {
        try {
          await setDoc(ref, {
            bhajanSlug: bhajan.id,
            title: bhajan.title.slice(0, 140),
            deity: bhajan.deity,
            ownerUid: user.uid,
            savedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, bookmarkPath);
        }
      }
      return;
    }

    setGuestSavedIds((prev) => {
      const exists = prev.includes(bhajan.id);
      const next = exists ? prev.filter((id) => id !== bhajan.id) : [bhajan.id, ...prev];
      try {
        localStorage.setItem(LOCAL_SAVED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Active playlists source (Firestore for verified signed-in users, localStorage for guests)
  const activePlaylists = useMemo(
    () => (user && user.emailVerified ? cloudPlaylists : guestPlaylists),
    [user, cloudPlaylists, guestPlaylists]
  );

  const persistGuestPlaylists = (updater: (prev: BhajanPlaylist[]) => BhajanPlaylist[]) => {
    setGuestPlaylists((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(LOCAL_PLAYLISTS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleCreatePlaylist = async (input: {
    id?: string;
    name: string;
    description: string;
    theme: PlaylistTheme;
    preferredSound: SoundPreset;
    bhajanIds?: string[];
  }): Promise<string | null> => {
    const cleanName = input.name.trim().slice(0, BLUEPRINT_LIMITS.playlistName.max);
    if (!cleanName) return null;
    const cleanDesc = input.description.trim().slice(0, BLUEPRINT_LIMITS.playlistDescription.max);
    const cleanTheme: PlaylistTheme = VALID_PLAYLIST_THEMES.has(input.theme) ? input.theme : 'custom';
    const cleanSound = normalizeSoundPreset(input.preferredSound);
    const cleanIds = sanitizeBhajanIdList(input.bhajanIds || []);
    const rawId = input.id && /^[a-zA-Z0-9_-]{1,128}$/.test(input.id) ? input.id : makeSafeSlug(cleanName);
    const playlistId = activePlaylists.some((p) => p.id === rawId) ? makeSafeSlug(cleanName) : rawId;

    if (user && user.emailVerified) {
      const path = `users/${user.uid}/playlists/${playlistId}`;
      try {
        await setDoc(doc(db, 'users', user.uid, 'playlists', playlistId), {
          name: cleanName,
          description: cleanDesc,
          theme: cleanTheme,
          preferredSound: cleanSound,
          bhajanIds: cleanIds,
          ownerUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return playlistId;
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
        return null;
      }
    }

    const now = Date.now();
    const created: BhajanPlaylist = {
      id: playlistId,
      name: cleanName,
      description: cleanDesc,
      theme: cleanTheme,
      preferredSound: cleanSound,
      bhajanIds: cleanIds,
      ownerUid: 'guest',
      createdAtMs: now,
      updatedAtMs: now,
    };
    persistGuestPlaylists((prev) => [...prev, created]);
    return playlistId;
  };

  const handleUpdatePlaylist = async (
    playlistId: string,
    updates: {
      name: string;
      description: string;
      theme: PlaylistTheme;
      preferredSound: SoundPreset;
      bhajanIds: string[];
    }
  ): Promise<void> => {
    const cleanName = updates.name.trim().slice(0, BLUEPRINT_LIMITS.playlistName.max);
    if (!cleanName) return;
    const cleanDesc = updates.description.trim().slice(0, BLUEPRINT_LIMITS.playlistDescription.max);
    const cleanTheme: PlaylistTheme = VALID_PLAYLIST_THEMES.has(updates.theme) ? updates.theme : 'custom';
    const cleanSound = normalizeSoundPreset(updates.preferredSound);
    const cleanIds = sanitizeBhajanIdList(updates.bhajanIds);

    if (user && user.emailVerified) {
      const path = `users/${user.uid}/playlists/${playlistId}`;
      try {
        await updateDoc(doc(db, 'users', user.uid, 'playlists', playlistId), {
          name: cleanName,
          description: cleanDesc,
          theme: cleanTheme,
          preferredSound: cleanSound,
          bhajanIds: cleanIds,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
      return;
    }

    const now = Date.now();
    persistGuestPlaylists((prev) =>
      prev.map((pl) =>
        pl.id === playlistId
          ? {
              ...pl,
              name: cleanName,
              description: cleanDesc,
              theme: cleanTheme,
              preferredSound: cleanSound,
              bhajanIds: cleanIds,
              updatedAtMs: now,
            }
          : pl
      )
    );
  };

  const handleDeletePlaylist = async (playlistId: string): Promise<void> => {
    if (user && user.emailVerified) {
      const path = `users/${user.uid}/playlists/${playlistId}`;
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'playlists', playlistId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
      return;
    }
    persistGuestPlaylists((prev) => prev.filter((pl) => pl.id !== playlistId));
  };

  const handleToggleBhajanInPlaylist = async (
    playlistId: string,
    bhajan: Bhajan,
    alsoSaveIfUnsaved = false
  ): Promise<void> => {
    const target = activePlaylists.find((p) => p.id === playlistId);
    if (!target) return;
    const exists = target.bhajanIds.includes(bhajan.id);
    const nextIds = exists
      ? target.bhajanIds.filter((id) => id !== bhajan.id)
      : [...target.bhajanIds, bhajan.id].slice(0, BLUEPRINT_LIMITS.playlistMaxItems);

    if (!exists && alsoSaveIfUnsaved && !savedIdSet.has(bhajan.id)) {
      await handleToggleSave(bhajan);
    }

    await handleUpdatePlaylist(playlistId, {
      name: target.name,
      description: target.description,
      theme: target.theme,
      preferredSound: target.preferredSound,
      bhajanIds: nextIds,
    });
  };

  const handleAutoGroupSavedIntoPlaylists = async (): Promise<number> => {
    if (savedBhajans.length === 0) return 0;
    let totalAdded = 0;

    for (const tpl of STARTER_PLAYLIST_TEMPLATES) {
      const spec = PLAYLIST_THEME_SPECS.find((s) => s.id === tpl.theme);
      if (!spec) continue;
      const matchingSavedIds = savedBhajans
        .filter((b) => spec.matchingMoods.includes(b.mood))
        .map((b) => b.id);
      if (matchingSavedIds.length === 0) continue;

      const existing = activePlaylists.find((p) => p.theme === tpl.theme);
      if (existing) {
        const merged = sanitizeBhajanIdList([...existing.bhajanIds, ...matchingSavedIds]);
        const delta = merged.length - existing.bhajanIds.length;
        if (delta > 0) {
          totalAdded += delta;
          await handleUpdatePlaylist(existing.id, {
            name: existing.name,
            description: existing.description,
            theme: existing.theme,
            preferredSound: existing.preferredSound,
            bhajanIds: merged,
          });
        }
      } else {
        const createdId = await handleCreatePlaylist({
          id: tpl.id,
          name: tpl.name,
          description: tpl.description,
          theme: tpl.theme,
          preferredSound: tpl.preferredSound,
          bhajanIds: matchingSavedIds,
        });
        if (createdId) {
          totalAdded += matchingSavedIds.length;
        }
      }
    }

    return totalAdded;
  };

  // Publish or update a Bhajan in Firestore
  const handlePublishSubmit = async (input: BhajanFormInput, editingId?: string) => {
    if (!user || !user.emailVerified) {
      throw new Error('Please sign in with a verified Google account to publish.');
    }

    const admin = isAdminUser(user);

    if (editingId) {
      const path = `bhajans/${editingId}`;
      const existing = communityBhajans.find((b) => b.id === editingId);
      try {
        const updatePayload: Record<string, unknown> = {
          title: input.title,
          subtitle: input.subtitle,
          deity: input.deity,
          category: input.category,
          language: input.language,
          mood: input.mood,
          poet: input.poet,
          openingVerse: input.openingVerse,
          lyricsOriginal: input.lyricsOriginal,
          lyricsTransliteration: input.lyricsTransliteration,
          meaning: input.meaning,
          readTimeMinutes: input.readTimeMinutes,
          isPublic: true,
          updatedAt: serverTimestamp(),
        };
        if (admin) {
          updatePayload.featured = input.featured;
        } else if (existing) {
          updatePayload.featured = existing.featured;
        }
        await updateDoc(doc(db, 'bhajans', editingId), updatePayload);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
      return;
    }

    const newId = makeSafeSlug(input.title);
    const path = `bhajans/${newId}`;
    const displayName = admin
      ? '@OnlyDevotional9'
      : (user.displayName || 'Devotee').trim().slice(0, 80);

    try {
      await setDoc(doc(db, 'bhajans', newId), {
        title: input.title,
        subtitle: input.subtitle,
        deity: input.deity,
        category: input.category,
        language: input.language,
        mood: input.mood,
        poet: input.poet,
        openingVerse: input.openingVerse,
        lyricsOriginal: input.lyricsOriginal,
        lyricsTransliteration: input.lyricsTransliteration,
        meaning: input.meaning,
        readTimeMinutes: input.readTimeMinutes,
        featured: admin ? input.featured : false,
        isPublic: true,
        authorUid: user.uid,
        authorName: displayName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSelectedBhajanId(newId);
      const url = new URL(window.location.href);
      url.searchParams.set('bhajan', newId);
      window.history.pushState({}, '', url.toString());
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const handleDeleteBhajan = async (bhajan: Bhajan) => {
    const path = `bhajans/${bhajan.id}`;
    try {
      await deleteDoc(doc(db, 'bhajans', bhajan.id));
      closeReader();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleOpenPublishNew = () => {
    setEditingBhajan(null);
    setAiDraft(null);
    setPublishOpen(true);
  };

  const handleUseComposedBhajan = (draft: BhajanFormInput) => {
    setEditingBhajan(null);
    setAiDraft(draft);
    setPublishOpen(true);
  };

  const handleOpenEdit = (bhajan: Bhajan) => {
    setEditingBhajan(bhajan);
    setAiDraft(null);
    setPublishOpen(true);
  };

  // Profile Logo & Owner Branding Save handler (global Firestore for owner, immediate local profile logo for visitors)
  const handleSaveBranding = async (nextBranding: SiteBranding) => {
    setBranding(nextBranding);
    try {
      localStorage.setItem(LOCAL_CUSTOM_BRANDING_KEY, JSON.stringify(nextBranding));
    } catch {
      // ignore storage quota errors
    }

    if (user && isAdminUser(user)) {
      const path = 'settings/branding';
      try {
        await setDoc(doc(db, 'settings', 'branding'), {
          logoUrl: nextBranding.logoUrl,
          brandHandle: nextBranding.brandHandle,
          tagline: nextBranding.tagline,
          logoShape: nextBranding.logoShape,
          logoSize: nextBranding.logoSize,
          defaultSound: nextBranding.defaultSound,
          isPublic: true,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    }
  };

  // Owner Sign-In trigger from footer, settings, or maintenance gate
  const handleOwnerSignIn = async (openTarget: 'controls' | 'logo' = 'controls') => {
    try {
      const signedIn = await signInWithGoogle();
      if (isAdminUser(signedIn)) {
        if (openTarget === 'logo') {
          setLogoEditorOpen(true);
        } else {
          setOwnerControlOpen(true);
        }
      }
    } catch {
      // ignore cancelled popup
    }
  };

  // Owner Webpage Update & Public / Private Publish handler (/sitePublish/live + branding sync)
  const handleSaveSitePublishUpdate = async (payload: OwnerSiteUpdatePayload) => {
    if (!user || !isAdminUser(user)) {
      throw new Error('Owner authentication required');
    }

    const cleanHandle =
      payload.brandHandle.trim().slice(0, BLUEPRINT_LIMITS.brandHandle.max) ||
      branding.brandHandle;
    const cleanTagline = payload.tagline.trim().slice(0, BLUEPRINT_LIMITS.tagline.max);
    const cleanAnnouncement = payload.announcement
      .trim()
      .slice(0, BLUEPRINT_LIMITS.siteAnnouncement.max);
    const cleanMaintenance =
      payload.maintenanceNote
        .trim()
        .slice(0, BLUEPRINT_LIMITS.siteMaintenanceNote.max) ||
      DEFAULT_SITE_PUBLISH_STATE.maintenanceNote;
    const cleanVersion =
      payload.releaseVersion
        .trim()
        .slice(0, BLUEPRINT_LIMITS.siteReleaseVersion.max) || 'v1.0';
    const nextNonce = payload.bumpRefresh
      ? Math.min(100000000, Math.max(0, Math.floor(sitePublishState.refreshNonce)) + 1)
      : Math.min(100000000, Math.max(0, Math.floor(sitePublishState.refreshNonce)));

    // Keep owner's own tab aligned with the nonce they just published
    initialRefreshNonceRef.current = nextNonce;

    const publishPath = 'sitePublish/live';
    const publishedAtValue =
      !sitePublishExistsRef.current || payload.visibility === 'public'
        ? serverTimestamp()
        : (sitePublishedAtRef.current ?? serverTimestamp());

    try {
      await setDoc(doc(db, 'sitePublish', 'live'), {
        visibility: payload.visibility,
        announcement: cleanAnnouncement,
        maintenanceNote: cleanMaintenance,
        releaseVersion: cleanVersion,
        refreshNonce: nextNonce,
        isPublic: true,
        updatedBy: user.uid,
        updatedAt: serverTimestamp(),
        publishedAt: publishedAtValue,
      });
    } catch (error) {
      handleFirestoreError(
        error,
        sitePublishExistsRef.current ? OperationType.UPDATE : OperationType.CREATE,
        publishPath
      );
      throw error;
    }

    if (cleanHandle !== branding.brandHandle || cleanTagline !== branding.tagline) {
      await handleSaveBranding({
        ...branding,
        brandHandle: cleanHandle,
        tagline: cleanTagline,
      });
    }
  };

  // One-click Owner "Make Webpage Public"
  const handleQuickMakePublic = async () => {
    await handleSaveSitePublishUpdate({
      visibility: 'public',
      announcement: sitePublishState.announcement,
      maintenanceNote: sitePublishState.maintenanceNote,
      releaseVersion: sitePublishState.releaseVersion,
      brandHandle: branding.brandHandle,
      tagline: branding.tagline,
      bumpRefresh: true,
    });
  };

  // Owner "Refresh Webpage for All Visitors" (bumps live refresh signal, clears stale caches, reloads)
  const handleOwnerRefreshWebpageForAll = async () => {
    if (!user || !isAdminUser(user)) {
      throw new Error('Owner authentication required');
    }
    await handleSaveSitePublishUpdate({
      visibility: sitePublishState.visibility,
      announcement: sitePublishState.announcement,
      maintenanceNote: sitePublishState.maintenanceNote,
      releaseVersion: sitePublishState.releaseVersion,
      brandHandle: branding.brandHandle,
      tagline: branding.tagline,
      bumpRefresh: true,
    });
    await refreshWebpageCachesAndReload();
  };

  // Owner "Refresh Live Cache Only" (no reload)
  const handleRefreshLocalCacheOnly = async (): Promise<string> => {
    const summary = await warmDevotionalOfflineCache();
    return `Live webpage cache refreshed cleanly (${summary.cachedAssets} cached assets ready).`;
  };

  // Sound Customizer & Indian Classical Solo Instruments handlers
  const handleSelectSoundPreset = async (next: SoundPreset, bpmOverride?: number) => {
    setHasCustomSoundChoice(true);
    setSoundPreset(next);
    soundPresetRef.current = next;
    try {
      localStorage.setItem(LOCAL_SOUND_KEY, next);
    } catch {
      // ignore storage errors
    }

    let activeBpm = soundBpmRef.current;
    if (typeof bpmOverride === 'number' && !Number.isNaN(bpmOverride)) {
      activeBpm = Math.max(52, Math.min(136, Math.round(bpmOverride)));
      setSoundBpm(activeBpm);
      soundBpmRef.current = activeBpm;
      try {
        localStorage.setItem(LOCAL_BPM_KEY, String(activeBpm));
      } catch {
        // ignore storage errors
      }
    }

    if (next === 'off') {
      userPausedSoundRef.current = true;
      sacredSoundEngine.stop();
      setIsSoundPlaying(false);
      setAwaitingGesture(false);
      return;
    }

    // Automatically select the sacred visualizer linked to the chosen mantra chant or instrument
    setVisualizerMode(getDefaultVisualizerForSound(next));

    userPausedSoundRef.current = false;
    sacredSoundEngine.setVolume(soundVolume);
    const started = await sacredSoundEngine.play(next, activeBpm);
    setIsSoundPlaying(started);
    setAwaitingGesture(!started);
  };

  const handleToggleSoundPlay = async () => {
    if (isSoundPlaying) {
      userPausedSoundRef.current = true;
      sacredSoundEngine.stop();
      setIsSoundPlaying(false);
      setAwaitingGesture(false);
      return;
    }

    const target: SoundPreset = soundPreset === 'off' ? 'om' : soundPreset;
    if (soundPreset === 'off') {
      setHasCustomSoundChoice(true);
      setSoundPreset('om');
      soundPresetRef.current = 'om';
      try {
        localStorage.setItem(LOCAL_SOUND_KEY, 'om');
      } catch {
        // ignore storage errors
      }
    }
    userPausedSoundRef.current = false;
    sacredSoundEngine.setVolume(soundVolume);
    const started = await sacredSoundEngine.play(target, soundBpmRef.current);
    setIsSoundPlaying(started);
    setAwaitingGesture(!started);
  };

  const handleChangeSoundVolume = (nextVolume: number) => {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    setSoundVolume(clamped);
    sacredSoundEngine.setVolume(clamped);
    try {
      localStorage.setItem(LOCAL_VOLUME_KEY, String(clamped));
    } catch {
      // ignore storage errors
    }
  };

  const handleChangeSoundBpm = (nextBpm: number) => {
    const clamped = Math.max(52, Math.min(136, Math.round(nextBpm)));
    setSoundBpm(clamped);
    soundBpmRef.current = clamped;
    sacredSoundEngine.setBpm(clamped);
    try {
      localStorage.setItem(LOCAL_BPM_KEY, String(clamped));
    } catch {
      // ignore storage errors
    }
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedDeity !== 'All' ||
    selectedCategory !== 'All';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDeity('All');
    setSelectedCategory('All');
  };

  const showLeadBanner = !hasActiveFilters && filteredBhajans.length > 0;
  const leadBhajan = showLeadBanner ? featuredBhajan : null;
  const gridBhajans = showLeadBanner
    ? filteredBhajans.filter((b) => b.id !== leadBhajan?.id)
    : filteredBhajans;

  const groupedByDeity = useMemo(() => {
    return DEITIES.map((deity) => ({
      deity,
      items: filteredBhajans.filter((b) => b.deity === deity),
    })).filter((group) => group.items.length > 0);
  }, [filteredBhajans]);

  const handleReadBhajanCard = (bhajan: Bhajan) => {
    const sourceId = `card-bhajan-${bhajan.id}-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const display = getDisplayBhajan(bhajan);
    const text = [
      display.title,
      display.subtitle,
      display.openingVerse,
      bhajan.meaning ? bhajan.meaning.slice(0, 320) : '',
    ]
      .filter(Boolean)
      .join('.\n');
    sacredSpeechReader.readText({
      sourceId,
      title: display.title,
      text,
      language,
    });
  };

  const handleReadCurrentPage = () => {
    const pageSourceId = `page-read-${selectedBhajan ? selectedBhajan.id : activeSection}-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === pageSourceId) {
      sacredSpeechReader.stop();
      return;
    }

    if (selectedBhajan) {
      const display = getDisplayBhajan(selectedBhajan);
      sacredSpeechReader.readText({
        sourceId: pageSourceId,
        title: display.title,
        text: `${display.title}.\n${display.subtitle}\n\n${selectedBhajan.lyricsTransliteration}\n\n${selectedBhajan.meaning}`,
        language,
      });
      return;
    }

    let title = ext.siteName;
    let body = '';

    if (activeSection === 'home') {
      const feat = getDisplayBhajan(featuredBhajan);
      title = `${ext.siteName} · ${homeCopy.navHome}`;
      body = `${t.heroHeadline}. ${t.emblemSubtitle}\n${feat.title}: ${feat.openingVerse}`;
    } else if (activeSection === 'library') {
      title = homeCopy.libraryPageTitle;
      const topLines = filteredBhajans
        .slice(0, 6)
        .map((b) => {
          const d = getDisplayBhajan(b);
          return `${d.title}: ${d.openingVerse}`;
        })
        .join('\n');
      body = `${homeCopy.libraryPageTitle}. ${homeCopy.libraryPageSubtitle}\n\n${topLines}`;
    } else if (activeSection === 'deities') {
      title = t.browseByDeity;
      body = DEITIES.map((d) => `${t.deities[d]}: ${ext.deityDescriptions[d]}`).join('\n');
    } else if (activeSection === 'mukoti-devatalu') {
      title = 'Mukoti Devatalu — All 33 Koti Devatas, Vamsham and Cosmic Interlinks';
      body =
        'Complete Vedic and Puranic archive of all 33 Mukoti Devatalu: 12 Adityas, 11 Rudras, 8 Vasus, and 2 Ashwini Kumaras, tracing their Father Pitru Vamsham and Mother Matru Vamsham from Lord Brahma, Maharshi Kashyapa, Dharma, and Daksha Prajapati, and showing how all sacred lineages interlink together.';
    } else if (activeSection === 'collections') {
      title = t.devotionalCollections;
      body = MOODS.map((m) => `${t.moods[m]}: ${ext.moodDescriptions[m]}`).join('\n');
    } else if (activeSection === 'saved') {
      title = t.savedBhajans;
      body =
        savedBhajans.length > 0
          ? savedBhajans.map((b) => getDisplayBhajan(b).title).join(', ')
          : `${ext.prayerShelfQuiet}. ${ext.prayerShelfHint}`;
    } else if (activeSection === 'vedic-medicine') {
      title = wCopy.medTitle;
      body = `${wCopy.medTitle}.\n${wCopy.medSubtitle}`;
    } else if (activeSection === 'yoga-mudras') {
      title = wCopy.yogaTitle;
      body = `${wCopy.yogaTitle}.\n${wCopy.yogaSubtitle}`;
    } else if (activeSection === 'rasi-phalalu') {
      title = wCopy.rasiTitle;
      body = `${wCopy.rasiTitle}.\n${wCopy.rasiSubtitle}`;
    } else if (activeSection === 'kundali-matching') {
      title = 'Full Vedic Kundali Matching — 36 Gunas Ashta Koota';
      body =
        'Complete Vedic Vivaha Kundali Matching with all eight Ashta Kootas totaling 36 Gunas, Lahiri Sidereal South Indian and North Indian planetary birth charts, Manglik Kuja Dosha, Nadi and Bhakoot Dosha cancellation checks, Rajju and Vedha Porutham, and personalized Shanti remedies.';
    } else if (activeSection === 'vastu-shastra') {
      title = 'Vastu Shastra — Complete End-to-End Guide and Solutions';
      body =
        'Classical Vedic architecture guide featuring the nine-zone Vastu Purusha Mandala, interactive Home Vastu Harmony Audit, six-stage Plot-to-Griha-Pravesh construction blueprint, room-by-room placement guidelines, and practical non-demolition remedies.';
    } else if (activeSection === 'visualizer') {
      title = 'Sacred Geometry Audio Visualizer';
      body =
        'Interactive Hindu sacred geometry audio visualizers: Dynamic Padma Mandala, Sri Chakra Yantra, Pranava Om Resonance, Sapta Chakra Lotus, and Temple Pulli Kolam.';
    } else if (activeSection === 'playlists') {
      title = 'Bhajan Playlists';
      body =
        activePlaylists.length > 0
          ? activePlaylists
              .map((pl) => `${pl.name}: ${pl.bhajanIds.length} hymns`)
              .join('. ')
          : 'Group your saved bhajans into themed devotional collections such as Morning Chants, Evening Aarti, or Meditation Music.';
    } else if (activeSection === 'ai-studio') {
      title = 'AI Bhajan and Sacred Chant Creator';
      body =
        'Compose original devotional bhajans, aartis, stotras, and sacred Sanskrit chants with AI, complete with pronunciation guidance, live voice chanting, and a Japa Mala counter.';
    } else if (activeSection === 'bhagavad-gita') {
      title = 'Shrimad Bhagavad Gita Shlokas';
      body = BHAGAVAD_GITA_SHLOKAS.slice(0, 6)
        .map((s) => `Chapter ${s.chapter}, Verse ${s.verse}: ${s.title}. ${s.translation}`)
        .join(' ');
    } else if (activeSection === 'itihasas-epics') {
      title = 'Complete Ramayana, Mahabharata and Great Sacred Epics';
      body =
        'Explore the complete Shrimad Valmiki Ramayana across all seven Kandas from Bala Kanda to Uttara Kanda, the complete Vyasa Mahabharata across all eighteen Parvas from Adi Parva to Svargarohana Parva, and eight timeless devotional epics including Harivamsa, Shrimad Bhagavatam, Devi Mahatmyam Durga Saptashati, Shri Ramcharitmanas, Yoga Vasishtha, Adhyatma Ramayana, Skanda Charitra, and Periya Puranam with Alwar Divya Prabandham.';
    } else if (activeSection === 'vedas-scriptures') {
      title = 'All Vedas, Upanishads, Puranas and Shastras';
      body =
        'Explore the complete Sanatana Dharma scriptural sanctuary: all four Vedas (Rigveda, Yajurveda, Samaveda, and Atharvaveda), thirteen principal Mukhya Upanishads plus the full 108 Muktikopanishad canon, all eighteen Mahapuranas and eighteen Upapuranas, and twenty-six classical Shastras including Shad Darshanas, Vedangas, Upavedas, Dharma, Niti, Natya, and Agamas.';
    } else if (activeSection === 'vratham-pooja') {
      title = 'All Gods Vratham and Shodashopachara Pooja Vidhanam';
      body =
        'Step-by-step Vratham and 16-Upachara Pooja Vidhanam for 18 sacred deities including Satyanarayana Swamy, Varalakshmi, Vinayaka Chavithi, Maha Shivaratri, Venkateswara Shanivara, Durga Navaratri, Saraswati, Rama Navami, Krishna Janmashtami, Hanuman, Subrahmanya Skanda Sashti, Ayyappa Mandala, Narasimha, Surya Ratha Saptami, Dattatreya, Santoshi Mata, Navagraha Shanti, and Annapurna Devi—complete with Sanskrit mantras, interactive Pooja Samagri checklists, fasting Niyama rules, and Vratha Kathas.';
    } else if (activeSection === 'dosha-nivarana') {
      title = 'Dosha Nivarana Pujas and Sacred Shanti Temples';
      body =
        'Authentic Vedic Dosha Nivarana guide covering Kala Sarpa Dosha, Kuja Manglik Dosha, Pitru Dosha, Rahu Ketu Dosha, Shani Sade Sati, Sarpa Naga Dosha, Navagraha Dosha, Guru Chandal Dosha, Nadi and Bhakoot Vivaha Dosha, and Chandra Dosha—complete with Shanti Pujas, Homams, Sanskrit Mantras, Samagri checklists, and sacred Indian Dosha Nivarana temples including Sri Kalahasti, Trimbakeshwar, Kukke Subrahmanya, Rameswaram, Vaitheeswaran Koil, Mangalnath Ujjain, Thirunallar, and Gaya Vishnupad.';
    } else if (activeSection === 'teerthayatra') {
      title = 'Teerthayatra — All-India Sacred Temples and Complete Travel Guide';
      body =
        'Explore revered temples of all Gods across North, South, East, West, and Central India—including Char Dham, Twelve Jyotirlingas, Shakti Peethas, Tirumala Venkateswara, Ayodhya Ram Mandir, Mathura Vrindavan, Sabarimala, Madurai Meenakshi, Kamakhya, Vaishno Devi, and Dosha Nivarana Kshetras—with live interactive Google Maps, live route planning, nearest railway stations and trains, state RTC buses, highway routes, airports, and darshan protocols.';
    }

    sacredSpeechReader.readText({
      sourceId: pageSourceId,
      title,
      text: body,
      language,
    });
  };

  const pageReadingActive =
    speechSnap.isActive &&
    speechSnap.sourceId ===
      `page-read-${selectedBhajan ? selectedBhajan.id : activeSection}-${language}`;

  const isBackgroundVisualizerActive =
    bgVisualizerEnabled &&
    ((isSoundPlaying && soundPreset !== 'off') ||
      speechSnap.isPlaying ||
      ragaPreviewSnap.isPlaying);

  const activeBackgroundRasa = useMemo<string | undefined>(() => {
    if (ragaPreviewSnap.isPlaying && ragaPreviewSnap.rasa) {
      return ragaPreviewSnap.rasa;
    }
    if (selectedBhajan) {
      return getClassicalMusicMeta(selectedBhajan).ragaInfo?.rasa;
    }
    if (isSoundPlaying && soundPreset !== 'off') {
      const instRaga = getRagaInfoForInstrument(soundPreset);
      if (instRaga?.rasa) return instRaga.rasa;
    }
    return featuredBhajan
      ? getClassicalMusicMeta(featuredBhajan).ragaInfo?.rasa
      : undefined;
  }, [ragaPreviewSnap, selectedBhajan, isSoundPlaying, soundPreset, featuredBhajan]);

  if (sitePublishState.visibility === 'private' && !isOwner) {
    return (
      <div
        dir={langOption.rtl ? 'rtl' : 'ltr'}
        className="min-h-screen flex items-center justify-center p-6 bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6]"
      >
        <div className="w-full max-w-lg rounded-3xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#1B1815] shadow-xl p-8 sm:p-10 text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-[#F9F5EC] dark:bg-[#241E18] border border-[#E4DDD0] dark:border-[#342C24] p-2 flex items-center justify-center">
            <img
              src={branding.logoUrl || DEFAULT_LOGO_URL}
              alt={`${branding.brandHandle} emblem`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain dark:brightness-125"
            />
          </div>

          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
              <Globe className="w-3.5 h-3.5" />
              <span>Sanctuary Refresh in Progress</span>
            </p>
            <h1 className="font-serif text-3xl font-bold golden-brand-glow">
              {branding.brandHandle || '@OnlyDevotional9'}
            </h1>
            <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#BDB5AA] max-w-md mx-auto">
              {sitePublishState.maintenanceNote || DEFAULT_SITE_PUBLISH_STATE.maintenanceNote}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => void refreshWebpageCachesAndReload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Refresh Webpage</span>
            </button>

            <button
              type="button"
              onClick={() => void handleOwnerSignIn('controls')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Owner Sign-In</span>
            </button>
          </div>

          <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
            {sitePublishState.releaseVersion} · Sanātana Dharma Devotional Sanctuary
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={langOption.rtl ? 'rtl' : 'ltr'}
      className="relative min-h-screen flex flex-col bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] transition-colors duration-200"
    >
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Subtle Pure-Transparent Brand Logo Watermark + Sacred Hindu Weapons, Tilaks & Vahanas Background Art */}
      <SacredBackgroundMotifs
        selection={sacredBg}
        visualizerActive={isBackgroundVisualizerActive}
      />

      {/* Full-Webpage Live Audio-Reactive Sacred Visualizer Backdrop (runs whenever music/audio plays) */}
      <SacredBackgroundVisualizer
        active={isBackgroundVisualizerActive}
        mode={visualizerMode}
        preset={soundPreset}
        bpm={soundBpm}
        volume={soundVolume}
        rasa={activeBackgroundRasa}
        intensity={bgVisualizerSettings.intensity}
        particleDensity={bgVisualizerSettings.particleDensity}
        colorTransitionSpeed={bgVisualizerSettings.colorTransitionSpeed}
      />

      <Header
        activeSection={activeSection}
        branding={branding}
        sacredBg={sacredBg}
        language={language}
        homeLabel={homeCopy.navHome}
        onNavigate={handleNavigate}
        onChangeLanguage={setLanguage}
        onSelectDeity={handleSelectDeityFilter}
        onOpenPublish={handleOpenPublishNew}
        onOpenSacredIcons={() => setSacredPickerOpenSignal((n) => n + 1)}
        onOpenLogoEditor={() => setLogoEditorOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenGlobalSearch={() => setGlobalSearchOpen(true)}
        isOwner={isOwner}
        siteVisibility={sitePublishState.visibility}
        onOpenOwnerControls={() => setOwnerControlOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        savedCount={savedBhajans.length}
        t={t}
        ext={ext}
      />

      {/* Owner-Only Private Mode Preview Ribbon */}
      {isOwner && sitePublishState.visibility === 'private' && (
        <div className="relative z-30 border-b border-[#B53708]/35 bg-[#B53708]/12 dark:bg-[#B53708]/25 text-[#7A2306] dark:text-[#FDE68A]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-medium">
              <EyeOff className="w-4 h-4 shrink-0 text-[#B53708] dark:text-[#FDBA74]" />
              <span>
                <strong>Private Maintenance Mode:</strong> Only you can preview the webpage right
                now. Public visitors see your maintenance notice.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleQuickMakePublic()}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#15803D] text-white font-semibold hover:bg-[#166534] transition-colors cursor-pointer"
              >
                <Rocket className="w-3.5 h-3.5" />
                <span>Make Webpage Public</span>
              </button>
              <button
                type="button"
                onClick={() => setOwnerControlOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#B53708]/40 bg-white/80 dark:bg-[#1B1815] text-[#7A2306] dark:text-[#FDE68A] font-semibold hover:border-[#B53708] transition-colors cursor-pointer"
              >
                <span>Owner Controls</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Website Updated Notification Bar (pushed when owner publishes a refresh) */}
      {remoteUpdateAvailable && (
        <div className="relative z-30 border-b border-[#15803D]/30 bg-[#15803D]/10 dark:bg-[#15803D]/22 text-[#14532D] dark:text-[#BBF7D0]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-medium">
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
              <span>
                A new webpage update ({sitePublishState.releaseVersion}) has been published. Refresh
                now to load the latest content.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void refreshWebpageCachesAndReload()}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#15803D] text-white font-semibold hover:bg-[#166534] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Refresh Webpage</span>
              </button>
              <button
                type="button"
                onClick={() => setRemoteUpdateAvailable(false)}
                aria-label="Dismiss update notification"
                className="p-1 rounded-lg hover:bg-black/10 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Owner Live Public Announcement Ribbon */}
      {sitePublishState.visibility === 'public' &&
        sitePublishState.announcement.trim().length > 0 &&
        dismissedAnnouncement !== sitePublishState.announcement.trim() && (
          <div className="relative z-30 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFF8EB] dark:bg-[#221B14] text-[#44403C] dark:text-[#EFE6D8]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <Megaphone className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                <p className="truncate sm:whitespace-normal font-medium">
                  {sitePublishState.announcement.trim()}
                </p>
                {sitePublishState.releaseVersion && (
                  <span className="hidden sm:inline-block shrink-0 px-2 py-0.5 rounded-md bg-[#B53708]/10 dark:bg-[#E06A3B]/15 text-[#B53708] dark:text-[#FDBA74] text-[10px] font-semibold">
                    {sitePublishState.releaseVersion}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDismissedAnnouncement(sitePublishState.announcement.trim())}
                aria-label="Dismiss announcement"
                className="p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

      {/* Unified Top Utility Bar: Grouped Display (Theme, Font, Size) · Voice Reader · Top Follow & Social Links */}
      <div className="relative z-30 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3]/85 dark:bg-[#191613]/92 backdrop-blur-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Single Grouped Theme, Font & Size Control + Read Page Aloud & Voice Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <ThemeMotifPopover
              themeColor={themeColor}
              sacredBg={sacredBg}
              typographyPrefs={typographyPrefs}
              darkMode={darkMode}
              readingFocus={readingFocus}
              language={language}
              pickerLabel={aiCopy.themePickerLabel}
              paperLightLabel={t.paperLight}
              eveningDarkLabel={t.eveningDark}
              readingFocusLabel={wCopy.readingFocus}
              updateLogoLabel={wCopy.updateLogo}
              forceOpenSignal={sacredPickerOpenSignal}
              onChangeTheme={setThemeColor}
              onChangeSacredBg={handleChangeSacredBg}
              onChangeTypography={setTypographyPrefs}
              onToggleDarkMode={() => setDarkMode((prev) => !prev)}
              onToggleReadingFocus={() => setReadingFocus((v) => !v)}
              onOpenLogoEditor={() => setLogoEditorOpen(true)}
            />

            {/* Enhanced Multilingual Read Page Aloud Button */}
            <button
              type="button"
              onClick={handleReadCurrentPage}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                pageReadingActive
                  ? 'border-[#B53708] bg-[#B53708] text-white'
                  : 'border-[#B53708]/45 bg-[#B53708]/10 dark:bg-[#E06A3B]/15 text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
              }`}
            >
              {pageReadingActive ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{pageReadingActive ? wCopy.stopReading : wCopy.readPageAloud}</span>
            </button>

            {/* Quick Voice Persona Selector: Soft Woman · Soft Man · Kids Voice */}
            <div
              role="group"
              aria-label="Choose text reader voice: Soft Woman, Soft Man, or Kids Voice"
              className="inline-flex items-center rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-0.5 shrink-0"
            >
              {VOICE_PERSONA_OPTIONS.map((opt) => {
                const active = speechSnap.voicePersona === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => sacredSpeechReader.setVoicePersona(opt.id)}
                    aria-pressed={active}
                    title={opt.description}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#B53708] text-white'
                        : 'text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Follow Option · Official Social Media Links (Instagram & YouTube) · Install App */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <FollowControl
              followerCount={followerCount}
              isFollowing={isFollowing}
              notificationsEnabled={notificationsEnabled}
              busy={followBusy}
              compact
              t={t}
              onToggleFollow={handleToggleFollow}
              onToggleNotifications={handleToggleNotifications}
            />

            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-4 w-px bg-[#D8CFC2] dark:bg-[#2F2924]"
            />

            <div className="inline-flex items-center gap-2.5 text-xs font-medium text-[#44403C] dark:text-[#D6CFC5]">
              <a
                href="https://www.instagram.com/OnlyDevotional9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors whitespace-nowrap"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span aria-hidden="true" className="text-[#A8A29E]">·</span>
              <a
                href="https://www.youtube.com/@OnlyDevotional9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors whitespace-nowrap"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <PWAInstallButton />
          </div>
        </div>
      </div>

      <main
        className="relative z-10 flex-1 custom-typography-scope"
        data-custom-font={typographyPrefs.fontStyle !== 'default' ? 'true' : undefined}
        data-font-bold={typographyPrefs.bold ? 'true' : undefined}
        data-font-italic={typographyPrefs.italic ? 'true' : undefined}
        data-font-underline={typographyPrefs.underline ? 'true' : undefined}
        data-font-color={typographyPrefs.fontColor !== 'default' ? 'custom' : undefined}
        style={
          {
            '--user-font-family': getFontCssFamily(typographyPrefs.fontStyle) || undefined,
            '--user-font-color':
              typographyPrefs.fontColor !== 'default'
                ? typographyPrefs.fontColor
                : undefined,
          } as CSSProperties
        }
      >
        {selectedBhajan ? (
          <BhajanReader
            bhajan={selectedBhajan}
            allBhajans={allBhajans}
            branding={branding}
            user={user}
            isSaved={savedIdSet.has(selectedBhajan.id)}
            language={language}
            t={t}
            ext={ext}
            soundPreset={soundPreset}
            isSoundPlaying={isSoundPlaying}
            soundBpm={soundBpm}
            followerCount={followerCount}
            isFollowing={isFollowing}
            notificationsEnabled={notificationsEnabled}
            followBusy={followBusy}
            onChangeLanguage={setLanguage}
            onPlayWithSong={(preset, bpm) => void handleSelectSoundPreset(preset, bpm)}
            onToggleSoundPlay={() => void handleToggleSoundPlay()}
            onChangeSoundBpm={handleChangeSoundBpm}
            onToggleFollow={handleToggleFollow}
            onToggleNotifications={handleToggleNotifications}
            onToggleSave={handleToggleSave}
            onBack={closeReader}
            onSelectBhajan={openBhajan}
            onEditBhajan={handleOpenEdit}
            onDeleteBhajan={handleDeleteBhajan}
            readingScale={bhajanReadingScale}
            onChangeReadingScale={handleChangeBhajanReadingScale}
          />
        ) : (
          <>
            {/* HOME PAGE VIEW */}
            {activeSection === 'home' && (
              <HomePage
                allBhajans={allBhajans}
                featuredBhajan={featuredBhajan}
                pageTranslations={pageTranslations}
                publicStats={publicStats}
                isLiked={isLiked}
                likeBusy={likeBusy}
                homeCommentCount={homeComments.length}
                savedCount={savedBhajans.length}
                playlistCount={activePlaylists.length}
                language={language}
                t={t}
                ext={ext}
                homeCopy={homeCopy}
                soundPreset={soundPreset}
                isSoundPlaying={isSoundPlaying}
                awaitingGesture={awaitingGesture}
                soundVolume={soundVolume}
                soundBpm={soundBpm}
                visualizerMode={visualizerMode}
                onChangeVisualizerMode={setVisualizerMode}
                bgVisualizerEnabled={bgVisualizerEnabled}
                onToggleBgVisualizer={() => setBgVisualizerEnabled((prev) => !prev)}
                onToggleLike={() => void handleToggleLike()}
                onOpenComments={() => setCommentsOpen(true)}
                onOpenRating={() => {
                  setRatingIsExitPrompt(false);
                  setRatingOpen(true);
                }}
                onNavigate={handleNavigate}
                onOpenBhajan={openBhajan}
                onSelectDeityDirectory={(deity) => {
                  setSelectedBhajanId(null);
                  setSelectedDirectoryDeity(deity);
                  setActiveSection('deities');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSelectTemple={(templeId) => {
                  setSelectedBhajanId(null);
                  setTeerthayatraTempleId(templeId);
                  setActiveSection('teerthayatra');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSelectSoundPreset={(preset, bpm) =>
                  void handleSelectSoundPreset(preset, bpm)
                }
                onToggleSoundPlay={() => void handleToggleSoundPlay()}
                onChangeSoundVolume={handleChangeSoundVolume}
                onChangeSoundBpm={handleChangeSoundBpm}
              />
            )}

            {/* LIBRARY VIEW */}
            {activeSection === 'library' && (
              <>
                <SacredSoundBar
                  preset={soundPreset}
                  isPlaying={isSoundPlaying}
                  awaitingGesture={awaitingGesture}
                  volume={soundVolume}
                  bpm={soundBpm}
                  language={language}
                  ext={ext}
                  visualizerMode={visualizerMode}
                  onChangeVisualizerMode={setVisualizerMode}
                  bgVisualizerEnabled={bgVisualizerEnabled}
                  onToggleBgVisualizer={() => setBgVisualizerEnabled((prev) => !prev)}
                  onSelectPreset={(next) => void handleSelectSoundPreset(next)}
                  onTogglePlay={() => void handleToggleSoundPlay()}
                  onChangeVolume={handleChangeSoundVolume}
                  onChangeBpm={handleChangeSoundBpm}
                />

                {/* Workspace Filter & Reading Preference Bar */}
                <section
                  ref={libraryRef}
                  aria-label="Search and filter bhajan library"
                  className="max-w-[1200px] mx-auto px-6 pt-12"
                >
                  <div className="pb-8 mb-8 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B] mb-2">
                        {homeCopy.libraryPageKicker}
                      </p>
                      <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {homeCopy.libraryPageTitle}
                      </h1>
                      <p className="mt-2.5 text-sm sm:text-base text-[#57534E] dark:text-[#BDB5AA] max-w-2xl">
                        {homeCopy.libraryPageSubtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenPublishNew}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{wCopy.uploadUpdateLyrics}</span>
                    </button>
                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                    {/* Search input */}
                    <div className="relative flex-1 max-w-md">
                      <Search
                        aria-hidden="true"
                        className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      />
                      <label htmlFor="bhajan-search" className="sr-only">
                        {t.searchPlaceholder}
                      </label>
                      <input
                        id="bhajan-search"
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.searchPlaceholder}
                        className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#B53708]"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          aria-label="Clear search"
                          onClick={() => setSearchQuery('')}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Right side: Category filter + Group by God / Grid View Toggle */}
                    <div className="flex flex-wrap items-center gap-3">
                      <div
                        role="group"
                        aria-label="Filter by form"
                        className="flex items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#1E1B18] overflow-x-auto"
                      >
                        {(['All', ...CATEGORIES] as const).map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              selectedCategory === cat
                                ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                            }`}
                          >
                            {cat === 'All' ? t.allForms : t.categories[cat]}
                          </button>
                        ))}
                      </div>

                      <div
                        role="group"
                        aria-label="Library organization mode"
                        className="flex items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#1E1B18] shrink-0"
                      >
                        <button
                          type="button"
                          onClick={() => setLibraryGroupByGod(true)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            libraryGroupByGod
                              ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                              : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                          }`}
                        >
                          <Layers className="w-3.5 h-3.5" />
                          <span>By God</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setLibraryGroupByGod(false)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            !libraryGroupByGod
                              ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                              : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                          }`}
                        >
                          <LayoutGrid className="w-3.5 h-3.5" />
                          <span>All Grid</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Sacred Gods Filter & Quick-Jump Directory Row (15 Deities) */}
                  <div className="py-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                    <div
                      role="group"
                      aria-label="Filter by deity"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {(['All', ...DEITIES] as const).map((deity) => {
                        const active = selectedDeity === deity;
                        const count =
                          deity === 'All'
                            ? allBhajans.length
                            : allBhajans.filter((b) => b.deity === deity).length;
                        return (
                          <button
                            key={deity}
                            type="button"
                            onClick={() => setSelectedDeity(deity)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              active
                                ? 'border-[#B53708] bg-[#B53708] text-white'
                                : 'border-[#E4DDD0]/70 dark:border-[#2C2722] bg-white/80 dark:bg-[#1B1815]/80 text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] hover:border-[#B53708]/60'
                            }`}
                          >
                            {deity !== 'All' && (
                              <DeitySacredIcon deity={deity} className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <span>{deity === 'All' ? t.allDeities : t.deities[deity]}</span>
                            <span
                              className={`text-[10px] tabular-nums ${
                                active ? 'text-white/85' : 'text-[#78716C] dark:text-[#A8A095]'
                              }`}
                            >
                              ({count})
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-4 text-xs text-[#78716C] dark:text-[#A8A095]">
                      <span className="tabular-nums">
                        {loadingPublic
                          ? '...'
                          : `${filteredBhajans.length} ${t.publicHymns}`}
                      </span>
                      {hasActiveFilters && (
                        <button
                          type="button"
                          onClick={resetFilters}
                          className="text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          {t.clearFilters}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Active Indian language reader tip */}
                  {language !== 'en' && (
                    <div className="mt-6 px-4 py-3 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3]/70 dark:bg-[#1B1815] flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                      <span>
                        <strong className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                          {ext.siteName} · {langOption.nativeName} ({langOption.name})
                        </strong>{' '}
                        —{' '}
                        {translatingPage
                          ? `${ext.translatingPageNotice}...`
                          : t.translatedNotice}
                      </span>
                      <button
                        type="button"
                        onClick={() => setLanguage('en')}
                        className="text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        {ext.switchToEnglish}
                      </button>
                    </div>
                  )}

                  {/* Tier 1: Featured Lead Hymn */}
                  {leadBhajan && (() => {
                    const displayLead = getDisplayBhajan(leadBhajan);
                    const leadMusic = getClassicalMusicMeta(leadBhajan);
                    return (
                      <div className="mt-10 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8">
                        <div className="mb-5 pb-3 border-b border-[#E4DDD0]/80 dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
                            {t.featuredLabel} · {t.deities[leadBhajan.deity]} ·{' '}
                            {t.categories[leadBhajan.category]}
                          </p>
                          <BhajanCardHeaderControls
                            bhajanId={`lead-${leadBhajan.id}`}
                            title={displayLead.title}
                            openingVerse={displayLead.openingVerse}
                            readingScale={bhajanReadingScale}
                            onChangeReadingScale={handleChangeBhajanReadingScale}
                            compact={false}
                          />
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                          <div className="lg:col-span-7">
                            <h2
                              style={{
                                fontSize: `${Math.round(32 * (bhajanReadingScale / 100) * 10) / 10}px`,
                              }}
                              className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-tight transition-[font-size] duration-100"
                            >
                              <button
                                type="button"
                                onClick={() => openBhajan(leadBhajan)}
                                className="text-left hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                              >
                                {displayLead.title}
                              </button>
                            </h2>
                            <p
                              style={{
                                fontSize: `${Math.round(15 * (bhajanReadingScale / 100) * 10) / 10}px`,
                              }}
                              className="mt-3 text-[#57534E] dark:text-[#BDB5AA] leading-relaxed max-w-2xl transition-[font-size] duration-100"
                            >
                              {displayLead.subtitle}
                            </p>
                            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                              <span>{leadBhajan.poet}</span>
                              <span aria-hidden="true">·</span>
                              <span>{leadMusic.ragam.split('(')[0].trim()}</span>
                              <span aria-hidden="true">·</span>
                              <span>{leadMusic.talam.split('·')[0].trim()}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums font-medium text-[#B53708] dark:text-[#E06A3B]">
                                {leadMusic.bpm} BPM
                              </span>
                            </div>
                          </div>

                          <div className="lg:col-span-5 lg:border-l lg:border-[#E4DDD0] lg:dark:border-[#2C2722] lg:pl-8 flex flex-col justify-between">
                            <p
                              style={{
                                fontSize: `${Math.round(20 * (bhajanReadingScale / 100) * 10) / 10}px`,
                              }}
                              className="font-serif italic leading-relaxed text-[#292524] dark:text-[#EAE3D8] transition-[font-size] duration-100"
                            >
                              “{displayLead.openingVerse}”
                            </p>
                            <div className="mt-6 flex items-center gap-5">
                              <button
                                type="button"
                                onClick={() => openBhajan(leadBhajan)}
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                              >
                                <span>{t.readFullLyrics}</span>
                                <ArrowUpRight className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleSave(leadBhajan)}
                                className="inline-flex items-center gap-1.5 text-xs text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer whitespace-nowrap"
                              >
                                {savedIdSet.has(leadBhajan.id) ? (
                                  <BookmarkCheck className="w-3.5 h-3.5 text-[#B53708]" />
                                ) : (
                                  <Bookmark className="w-3.5 h-3.5" />
                                )}
                                <span>
                                  {savedIdSet.has(leadBhajan.id) ? t.savedLabel : t.save}
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Tier 2: Categorized by Sacred God Groups (Default) OR Flat Grid */}
                  {filteredBhajans.length === 0 ? (
                    <div className="py-20 text-center max-w-md mx-auto">
                      <p className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                        {t.noMatchesTitle}
                      </p>
                      <p className="mt-2 text-sm text-[#57534E] dark:text-[#BDB5AA]">
                        {t.noMatchesDesc}
                      </p>
                      <div className="mt-6 flex items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={resetFilters}
                          className="px-4 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] cursor-pointer"
                        >
                          {t.resetFilters}
                        </button>
                        <button
                          type="button"
                          onClick={handleOpenPublishNew}
                          className="px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] cursor-pointer"
                        >
                          {t.publishBhajan}
                        </button>
                      </div>
                    </div>
                  ) : libraryGroupByGod && selectedDeity === 'All' ? (
                    <div className="mt-12 space-y-14">
                      {groupedByDeity.map(({ deity, items }) => {
                        const sacred = DEITY_SACRED_IDENTITIES[deity];
                        return (
                          <section
                            key={deity}
                            aria-label={`${t.deities[deity]} devotional hymns`}
                            className="space-y-6"
                          >
                            {/* God Group Section Header */}
                            <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                              <div className="flex items-start gap-3.5">
                                <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[#C69338]/60 dark:border-[#D9A74A]/50 bg-[#231B13] shrink-0">
                                  <img
                                    src={getDeityArtwork(deity).src}
                                    alt={getDeityArtwork(deity).alt}
                                    referrerPolicy="no-referrer"
                                    className={`w-full h-full object-cover ${getDeityArtwork(deity).objectPosition || 'object-top'}`}
                                  />
                                </div>
                                <div>
                                  <div className="flex flex-wrap items-baseline gap-2.5">
                                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                                      {t.deities[deity]}
                                    </h2>
                                    <span className="font-devanagari text-xs text-[#B53708] dark:text-[#E06A3B]">
                                      {sacred.sanskritMantra}
                                    </span>
                                  </div>
                                  <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                                    Ayudha: <span className="text-[#44403C] dark:text-[#D6CFC5]">{sacred.ayudha}</span>
                                    {' · '}Tilak: <span className="text-[#44403C] dark:text-[#D6CFC5]">{sacred.tilak}</span>
                                    {' · '}Vahana: <span className="text-[#44403C] dark:text-[#D6CFC5]">{sacred.vahana}</span>
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => setSelectedDeity(deity)}
                                className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline tabular-nums whitespace-nowrap cursor-pointer"
                              >
                                {items.length} {t.publicHymns} · Filter →
                              </button>
                            </div>

                            {/* God's Bhajans & Lyrics Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
                              {items.map((bhajan) => {
                                const saved = savedIdSet.has(bhajan.id);
                                const display = getDisplayBhajan(bhajan);
                                const music = getClassicalMusicMeta(bhajan);
                                return (
                                  <article
                                    key={bhajan.id}
                                    className="group flex flex-col justify-between rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white/95 dark:bg-[#1B1815]/95 p-6 transition-colors hover:border-[#B53708]/60 dark:hover:border-[#E06A3B]/60"
                                  >
                                    <div>
                                      <div className="mb-3">
                                        <div className="flex items-center justify-between gap-2 text-xs text-[#78716C] dark:text-[#A8A095]">
                                          <div className="flex items-center gap-1.5 truncate">
                                            <span className="font-medium text-[#B53708] dark:text-[#E06A3B]">
                                              {t.categories[bhajan.category]}
                                            </span>
                                            <span aria-hidden="true">·</span>
                                            <span className="tabular-nums">{music.bpm} BPM</span>
                                          </div>

                                          <button
                                            type="button"
                                            aria-label={
                                              saved
                                                ? `Remove ${display.title} from saved`
                                                : `Save ${display.title}`
                                            }
                                            onClick={() => handleToggleSave(bhajan)}
                                            className="p-1.5 -mr-1.5 text-[#78716C] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer shrink-0"
                                          >
                                            {saved ? (
                                              <BookmarkCheck className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                                            ) : (
                                              <Bookmark className="w-4 h-4" />
                                            )}
                                          </button>
                                        </div>

                                        <BhajanCardHeaderControls
                                          bhajanId={`grp-${bhajan.id}`}
                                          title={display.title}
                                          openingVerse={display.openingVerse}
                                          readingScale={bhajanReadingScale}
                                          onChangeReadingScale={handleChangeBhajanReadingScale}
                                        />
                                      </div>

                                      <h3
                                        style={{
                                          fontSize: `${Math.round(23 * (bhajanReadingScale / 100) * 10) / 10}px`,
                                        }}
                                        className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug transition-[font-size] duration-100"
                                      >
                                        <button
                                          type="button"
                                          onClick={() => openBhajan(bhajan)}
                                          className="text-left group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors cursor-pointer"
                                        >
                                          {display.title}
                                        </button>
                                      </h3>

                                      <p
                                        style={{
                                          fontSize: `${Math.round(16 * (bhajanReadingScale / 100) * 10) / 10}px`,
                                        }}
                                        className="mt-3 font-serif italic leading-relaxed text-[#44403C] dark:text-[#D6CFC5] line-clamp-2 transition-[font-size] duration-100"
                                      >
                                        “{display.openingVerse}”
                                      </p>

                                      <p className="mt-3 text-[11px] text-[#78716C] dark:text-[#A8A095] truncate">
                                        {music.ragam.split('(')[0].trim()} ·{' '}
                                        {music.talam.split('(')[0].trim()}
                                      </p>
                                    </div>

                                    <div className="mt-5 pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between gap-3 text-xs">
                                      <span className="text-[#78716C] dark:text-[#A8A095] truncate">
                                        {bhajan.poet}
                                      </span>
                                      <div className="flex items-center gap-2.5 shrink-0">
                                        <button
                                          type="button"
                                          onClick={() => handleReadBhajanCard(bhajan)}
                                          aria-label={`${wCopy.readAloud} ${display.title}`}
                                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border transition-colors cursor-pointer ${
                                            speechSnap.isActive &&
                                            speechSnap.sourceId === `card-bhajan-${bhajan.id}-${language}`
                                              ? 'border-[#B53708] bg-[#B53708] text-white'
                                              : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708]'
                                          }`}
                                        >
                                          {speechSnap.isActive &&
                                          speechSnap.sourceId === `card-bhajan-${bhajan.id}-${language}` ? (
                                            <Square className="w-3 h-3 fill-current" />
                                          ) : (
                                            <Volume2 className="w-3 h-3" />
                                          )}
                                          <span>{wCopy.readAloud}</span>
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => openBhajan(bhajan)}
                                          className="inline-flex items-center gap-1 font-medium text-[#1C1917] dark:text-[#F4EFE6] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                        >
                                          <span>{t.read}</span>
                                          <ArrowUpRight className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                  </article>
                                );
                              })}
                            </div>
                          </section>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                      {gridBhajans.map((bhajan) => {
                        const saved = savedIdSet.has(bhajan.id);
                        const display = getDisplayBhajan(bhajan);
                        const music = getClassicalMusicMeta(bhajan);
                        const art = getDeityArtwork(bhajan.deity);
                        return (
                          <article
                            key={bhajan.id}
                            className="group flex flex-col justify-between rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white/95 dark:bg-[#1B1815]/95 transition-colors hover:border-[#C9BCAA] dark:hover:border-[#433B33]"
                          >
                            <div>
                              <button
                                type="button"
                                onClick={() => openBhajan(bhajan)}
                                className="block w-full aspect-[16/9] overflow-hidden bg-[#231B13] cursor-pointer"
                              >
                                <img
                                  src={art.src}
                                  alt={`${display.title} — ${art.alt}`}
                                  referrerPolicy="no-referrer"
                                  className={`w-full h-full object-cover ${art.objectPosition || 'object-top'} transition-transform duration-300 group-hover:scale-[1.03]`}
                                />
                              </button>
                              <div className="p-6 pb-0">
                              <div className="mb-3">
                                <div className="flex items-center justify-between gap-2 text-xs text-[#78716C] dark:text-[#A8A095]">
                                  <div className="flex items-center gap-1.5 truncate">
                                    <span className="font-medium text-[#B53708] dark:text-[#E06A3B]">
                                      {t.deities[bhajan.deity]}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>{t.categories[bhajan.category]}</span>
                                    <span aria-hidden="true">·</span>
                                    <span className="tabular-nums">{music.bpm} BPM</span>
                                  </div>

                                  <button
                                    type="button"
                                    aria-label={
                                      saved
                                        ? `Remove ${display.title} from saved`
                                        : `Save ${display.title}`
                                    }
                                    onClick={() => handleToggleSave(bhajan)}
                                    className="p-1.5 -mr-1.5 text-[#78716C] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer shrink-0"
                                  >
                                    {saved ? (
                                      <BookmarkCheck className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                                    ) : (
                                      <Bookmark className="w-4 h-4" />
                                    )}
                                  </button>
                                </div>

                                <BhajanCardHeaderControls
                                  bhajanId={`grid-${bhajan.id}`}
                                  title={display.title}
                                  openingVerse={display.openingVerse}
                                  readingScale={bhajanReadingScale}
                                  onChangeReadingScale={handleChangeBhajanReadingScale}
                                />
                              </div>

                              <h3
                                style={{
                                  fontSize: `${Math.round(23 * (bhajanReadingScale / 100) * 10) / 10}px`,
                                }}
                                className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug transition-[font-size] duration-100"
                              >
                                <button
                                  type="button"
                                  onClick={() => openBhajan(bhajan)}
                                  className="text-left group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors cursor-pointer"
                                >
                                  {display.title}
                                </button>
                              </h3>

                              <p
                                style={{
                                  fontSize: `${Math.round(16 * (bhajanReadingScale / 100) * 10) / 10}px`,
                                }}
                                className="mt-3 font-serif italic leading-relaxed text-[#44403C] dark:text-[#D6CFC5] line-clamp-2 transition-[font-size] duration-100"
                              >
                                “{display.openingVerse}”
                              </p>

                              <p className="mt-3 text-[11px] text-[#78716C] dark:text-[#A8A095] truncate">
                                {music.ragam.split('(')[0].trim()} ·{' '}
                                {music.talam.split('(')[0].trim()}
                              </p>
                              </div>
                            </div>

                            <div className="mt-5 mx-6 mb-6 pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between gap-3 text-xs">
                              <span className="text-[#78716C] dark:text-[#A8A095] truncate">
                                {bhajan.poet}
                              </span>
                              <div className="flex items-center gap-2.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleReadBhajanCard(bhajan)}
                                  aria-label={`${wCopy.readAloud} ${display.title}`}
                                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border transition-colors cursor-pointer ${
                                    speechSnap.isActive &&
                                    speechSnap.sourceId === `card-bhajan-${bhajan.id}-${language}`
                                      ? 'border-[#B53708] bg-[#B53708] text-white'
                                      : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708]'
                                  }`}
                                >
                                  {speechSnap.isActive &&
                                  speechSnap.sourceId === `card-bhajan-${bhajan.id}-${language}` ? (
                                    <Square className="w-3 h-3 fill-current" />
                                  ) : (
                                    <Volume2 className="w-3 h-3" />
                                  )}
                                  <span>{wCopy.readAloud}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openBhajan(bhajan)}
                                  className="inline-flex items-center gap-1 font-medium text-[#1C1917] dark:text-[#F4EFE6] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  <span>{t.read}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </section>

                <AiDevotionalStudio
                  bhajans={allBhajans}
                  language={language}
                  t={t}
                  ext={ext}
                  onUseComposedBhajan={handleUseComposedBhajan}
                  onPlayInstrument={(preset, bpm) =>
                    void handleSelectSoundPreset(preset, bpm)
                  }
                />
              </>
            )}

            {/* DEITIES DIRECTORY & COMPLETE SACRED GODS ENCYCLOPEDIA VIEW */}
            {activeSection === 'deities' && (
              <DeitiesDirectoryTab
                allBhajans={allBhajans}
                language={language}
                t={t}
                ext={ext}
                getDisplayBhajan={getDisplayBhajan}
                onChangeLanguage={setLanguage}
                onOpenBhajan={openBhajan}
                onFilterLibraryByDeity={handleSelectDeityFilter}
                onPlaySound={(preset) => void handleSelectSoundPreset(preset)}
                initialDeity={selectedDirectoryDeity}
                onOpenMukotiDevatalu={() => handleNavigate('mukoti-devatalu')}
              />
            )}

            {/* ALL 33 MUKOTI DEVATALU, PITRU/MATRU VAMSHAM & COSMIC INTERLINK ARCHIVE */}
            {activeSection === 'mukoti-devatalu' && (
              <MukotiDevataluTab language={language} />
            )}

            {/* COLLECTIONS (MOODS) VIEW */}
            {activeSection === 'collections' && (
              <section className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
                <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                  <div className="max-w-2xl">
                    <p className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] mb-3">
                      {ext.sanatanaDharma} · {t.navCollections}
                    </p>
                    <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {t.devotionalCollections}
                    </h1>
                  </div>
                  <LanguageSelector
                    id="collections-language-selector"
                    value={language}
                    onChange={setLanguage}
                    label={t.translateWebsite}
                  />
                </div>

                {/* Search Bar for Devotional Moods & Collections */}
                <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-xl">
                    <Search
                      aria-hidden="true"
                      className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <label htmlFor="collections-search-input" className="sr-only">
                      Search moods, rasas, bhavas, or hymns
                    </label>
                    <input
                      id="collections-search-input"
                      type="search"
                      value={collectionsSearchQuery}
                      onChange={(e) => setCollectionsSearchQuery(e.target.value)}
                      placeholder="Search any mood, Navarasa, Bhakti Bhava, deity, or hymn (e.g. Shanta, Morning, Aarti, Karuna)..."
                      className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
                    />
                    {collectionsSearchQuery && (
                      <button
                        type="button"
                        aria-label="Clear collections search"
                        onClick={() => setCollectionsSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  {collectionsSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setCollectionsSearchQuery('')}
                      className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer self-start sm:self-center"
                    >
                      Clear search
                    </button>
                  )}
                </div>

                {/* Interactive Mood Family Filter Bar */}
                <div
                  className="mt-4 flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Filter devotional moods by classical tradition"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedMoodGroup === 'all'}
                    onClick={() => setSelectedMoodGroup('all')}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                      selectedMoodGroup === 'all'
                        ? 'bg-[#B53708] text-white border-[#B53708]'
                        : 'bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]/50'
                    }`}
                  >
                    All Moods ({MOODS.length})
                  </button>
                  {MOOD_GROUPS.map((group) => {
                    const active = selectedMoodGroup === group.id;
                    return (
                      <button
                        key={group.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedMoodGroup(group.id)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                          active
                            ? 'bg-[#B53708] text-white border-[#B53708]'
                            : 'bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]/50'
                        }`}
                      >
                        {group.shortLabel} ({group.moods.length})
                      </button>
                    );
                  })}
                </div>

                <div className="mt-10 space-y-14">
                  {(selectedMoodGroup === 'all'
                    ? MOOD_GROUPS
                    : MOOD_GROUPS.filter((g) => g.id === selectedMoodGroup)
                  ).map((group) => {
                    const cq = collectionsSearchQuery.trim().toLowerCase();
                    const visibleMoods = group.moods.filter((mood) => {
                      if (!cq) return true;
                      const moodLabel = (t.moods[mood] || mood).toLowerCase();
                      const moodDesc = (ext.moodDescriptions[mood] || '').toLowerCase();
                      const moodItems = allBhajans.filter((b) => b.mood === mood);
                      const matchesMood =
                        mood.toLowerCase().includes(cq) ||
                        moodLabel.includes(cq) ||
                        moodDesc.includes(cq) ||
                        group.label.toLowerCase().includes(cq);
                      if (matchesMood) return true;
                      return moodItems.some((b) =>
                        `${b.title} ${b.deity} ${b.poet} ${b.subtitle}`.toLowerCase().includes(cq)
                      );
                    });
                    if (cq && visibleMoods.length === 0) return null;

                    const groupHymnCount = visibleMoods.reduce(
                      (acc, mood) => acc + allBhajans.filter((b) => b.mood === mood).length,
                      0
                    );
                    return (
                      <div key={group.id} className="space-y-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-3 border-b-2 border-[#B53708]/25 dark:border-[#E06A3B]/30">
                          <div>
                            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                              {group.label}
                            </h2>
                            <p className="mt-1 text-sm text-[#57534E] dark:text-[#BDB5AA]">
                              {group.subtitle}
                            </p>
                          </div>
                          <span className="text-xs font-medium text-[#78716C] dark:text-[#A8A095] tabular-nums whitespace-nowrap">
                            {visibleMoods.length} moods · {groupHymnCount} {t.publicHymns}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {visibleMoods.map((mood, idx) => {
                            const items = allBhajans.filter((b) => b.mood === mood);
                            const hasItems = items.length > 0;
                            return (
                              <div
                                key={mood}
                                className={
                                  hasItems
                                    ? 'col-span-full pt-2 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]'
                                    : 'rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white/80 dark:bg-[#1B1815]/80 p-4 flex flex-col justify-between gap-2'
                                }
                              >
                                <div className="flex flex-wrap items-baseline justify-between gap-3">
                                  <div className="min-w-0">
                                    <h3
                                      className={
                                        hasItems
                                          ? 'font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]'
                                          : 'font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]'
                                      }
                                    >
                                      {String(idx + 1).padStart(2, '0')}. {t.moods[mood]}
                                    </h3>
                                    <p className="mt-1 text-sm text-[#57534E] dark:text-[#BDB5AA]">
                                      {ext.moodDescriptions[mood]}
                                    </p>
                                  </div>
                                  <span className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums shrink-0">
                                    {items.length} {t.publicHymns}
                                  </span>
                                </div>

                                {hasItems && (
                                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {items.map((bhajan) => {
                                      const display = getDisplayBhajan(bhajan);
                                      const music = getClassicalMusicMeta(bhajan);
                                      return (
                                        <article
                                          key={bhajan.id}
                                          className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 flex flex-col justify-between"
                                        >
                                          <div>
                                            <div className="mb-3">
                                              <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                                                <span className="text-[#B53708] dark:text-[#E06A3B] font-medium">
                                                  {t.deities[bhajan.deity]}
                                                </span>{' '}
                                                · {t.categories[bhajan.category]} · {music.bpm} BPM
                                              </p>
                                              <BhajanCardHeaderControls
                                                bhajanId={`col-${bhajan.id}`}
                                                title={display.title}
                                                openingVerse={display.openingVerse}
                                                readingScale={bhajanReadingScale}
                                                onChangeReadingScale={handleChangeBhajanReadingScale}
                                              />
                                            </div>
                                            <h4
                                              style={{
                                                fontSize: `${Math.round(23 * (bhajanReadingScale / 100) * 10) / 10}px`,
                                              }}
                                              className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6] transition-[font-size] duration-100"
                                            >
                                              <button
                                                type="button"
                                                onClick={() => openBhajan(bhajan)}
                                                className="text-left hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                                              >
                                                {display.title}
                                              </button>
                                            </h4>
                                            <p
                                              style={{
                                                fontSize: `${Math.round(16 * (bhajanReadingScale / 100) * 10) / 10}px`,
                                              }}
                                              className="mt-2.5 font-serif italic text-[#44403C] dark:text-[#D6CFC5] transition-[font-size] duration-100"
                                            >
                                              “{display.openingVerse}”
                                            </p>
                                          </div>
                                          <div className="mt-5 pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between text-xs">
                                            <span className="text-[#78716C] dark:text-[#A8A095] truncate">
                                              {music.ragam.split('(')[0].trim()} · {music.talam.split('(')[0].trim()}
                                            </span>
                                            <button
                                              type="button"
                                              onClick={() => openBhajan(bhajan)}
                                              className="font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer shrink-0"
                                            >
                                              {t.readFullLyrics}
                                            </button>
                                          </div>
                                        </article>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* SAVED BOOKMARKS VIEW */}
            {activeSection === 'saved' && (
              <section className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
                <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                  <div className="max-w-2xl">
                    <p className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] mb-3">
                      {t.navSaved}
                    </p>
                    <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {t.savedBhajans}
                    </h1>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleNavigate('playlists')}
                      className="px-4 py-2 rounded-xl border border-[#B53708] text-xs sm:text-sm font-medium text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Organize into Playlists →
                    </button>
                    <LanguageSelector
                      id="saved-language-selector"
                      value={language}
                      onChange={setLanguage}
                      label={t.translateWebsite}
                    />
                  </div>
                </div>

                {/* Search Bar for Saved Bookmarks */}
                <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1 max-w-xl">
                    <Search
                      aria-hidden="true"
                      className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <label htmlFor="saved-bhajans-search" className="sr-only">
                      Search saved bhajans
                    </label>
                    <input
                      id="saved-bhajans-search"
                      type="search"
                      value={savedSearchQuery}
                      onChange={(e) => setSavedSearchQuery(e.target.value)}
                      placeholder="Search your saved bhajans by title, deity, poet, or playlist..."
                      className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
                    />
                    {savedSearchQuery && (
                      <button
                        type="button"
                        aria-label="Clear saved bhajans search"
                        onClick={() => setSavedSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
                    {savedBhajans.length} saved
                  </p>
                </div>

                {savedBhajans.length === 0 ? (
                  <div className="py-20 text-center max-w-md mx-auto">
                    <p className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                      {ext.prayerShelfQuiet}
                    </p>
                    <p className="mt-2.5 text-sm text-[#57534E] dark:text-[#BDB5AA]">
                      {ext.prayerShelfHint}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleNavigate('library')}
                      className="mt-6 px-5 py-2.5 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer"
                    >
                      {t.exploreLibrary}
                    </button>
                  </div>
                ) : (() => {
                  const sq = savedSearchQuery.trim().toLowerCase();
                  const filteredSaved = sq
                    ? savedBhajans.filter((b) => {
                        const display = getDisplayBhajan(b);
                        const plNames = activePlaylists
                          .filter((pl) => pl.bhajanIds.includes(b.id))
                          .map((pl) => pl.name)
                          .join(' ');
                        return `${b.title} ${display.title} ${b.deity} ${t.deities[b.deity]} ${b.poet} ${b.category} ${b.openingVerse} ${plNames}`
                          .toLowerCase()
                          .includes(sq);
                      })
                    : savedBhajans;

                  if (filteredSaved.length === 0) {
                    return (
                      <div className="py-16 text-center max-w-md mx-auto">
                        <p className="font-serif text-xl font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                          No saved bhajans match “{savedSearchQuery}”
                        </p>
                        <button
                          type="button"
                          onClick={() => setSavedSearchQuery('')}
                          className="mt-4 px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] cursor-pointer"
                        >
                          Show All Saved Bhajans
                        </button>
                      </div>
                    );
                  }

                  return (
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredSaved.map((bhajan) => {
                      const display = getDisplayBhajan(bhajan);
                      const assignedPlaylists = activePlaylists.filter((pl) =>
                        pl.bhajanIds.includes(bhajan.id)
                      );
                      return (
                        <article
                          key={bhajan.id}
                          className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 flex flex-col justify-between"
                        >
                          <div>
                            <div className="mb-3">
                              <div className="flex items-center justify-between text-xs text-[#78716C] dark:text-[#A8A095]">
                                <span>
                                  <span className="text-[#B53708] dark:text-[#E06A3B] font-medium">
                                    {t.deities[bhajan.deity]}
                                  </span>{' '}
                                  · {t.categories[bhajan.category]}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleToggleSave(bhajan)}
                                  className="text-[#78716C] hover:text-[#991B1B] cursor-pointer"
                                >
                                  {ext.removeLabel}
                                </button>
                              </div>
                              <BhajanCardHeaderControls
                                bhajanId={`saved-${bhajan.id}`}
                                title={display.title}
                                openingVerse={display.openingVerse}
                                readingScale={bhajanReadingScale}
                                onChangeReadingScale={handleChangeBhajanReadingScale}
                              />
                            </div>
                            <h2
                              style={{
                                fontSize: `${Math.round(23 * (bhajanReadingScale / 100) * 10) / 10}px`,
                              }}
                              className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6] transition-[font-size] duration-100"
                            >
                              <button
                                type="button"
                                onClick={() => openBhajan(bhajan)}
                                className="text-left hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                              >
                                {display.title}
                              </button>
                            </h2>
                            <p
                              style={{
                                fontSize: `${Math.round(16 * (bhajanReadingScale / 100) * 10) / 10}px`,
                              }}
                              className="mt-3 font-serif italic text-[#44403C] dark:text-[#D6CFC5] line-clamp-2 transition-[font-size] duration-100"
                            >
                              “{display.openingVerse}”
                            </p>
                            {assignedPlaylists.length > 0 && (
                              <p className="mt-3 text-[11px] text-[#78716C] dark:text-[#A8A095]">
                                In playlists: {assignedPlaylists.map((p) => p.name).join(' · ')}
                              </p>
                            )}
                          </div>

                          <div className="mt-6 pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-3">
                            {activePlaylists.length > 0 && (
                              <label className="block">
                                <span className="sr-only">Add to playlist</span>
                                <select
                                  value=""
                                  onChange={(e) => {
                                    const pid = e.target.value;
                                    if (!pid) return;
                                    void handleToggleBhajanInPlaylist(pid, bhajan, false);
                                  }}
                                  className="w-full px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs text-[#1C1917] dark:text-[#F4EFE6] cursor-pointer focus:outline-none focus:border-[#B53708]"
                                >
                                  <option value="">+ Add / remove from playlist...</option>
                                  {activePlaylists.map((pl) => {
                                    const alreadyIn = pl.bhajanIds.includes(bhajan.id);
                                    return (
                                      <option key={pl.id} value={pl.id}>
                                        {alreadyIn ? `✓ ${pl.name} (remove)` : `+ ${pl.name}`}
                                      </option>
                                    );
                                  })}
                                </select>
                              </label>
                            )}
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-[#78716C] dark:text-[#A8A095]">
                                {bhajan.poet}
                              </span>
                              <button
                                type="button"
                                onClick={() => openBhajan(bhajan)}
                                className="font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                              >
                                {t.readFullLyrics}
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                  );
                })()}
              </section>
            )}

            {/* BHAJAN PLAYLISTS TAB */}
            {activeSection === 'playlists' && (
              <PlaylistsTab
                playlists={activePlaylists}
                savedBhajans={savedBhajans}
                allBhajans={allBhajans}
                savedIdSet={savedIdSet}
                isSignedIn={Boolean(user && user.emailVerified)}
                language={language}
                t={t}
                ext={ext}
                getDisplayBhajan={getDisplayBhajan}
                onChangeLanguage={setLanguage}
                onOpenBhajan={openBhajan}
                onCreatePlaylist={handleCreatePlaylist}
                onUpdatePlaylist={handleUpdatePlaylist}
                onDeletePlaylist={handleDeletePlaylist}
                onToggleBhajanInPlaylist={handleToggleBhajanInPlaylist}
                onAutoGroupSaved={handleAutoGroupSavedIntoPlaylists}
                onPlayWithSound={(nextSound) => void handleSelectSoundPreset(nextSound)}
                onSignIn={() => void signInWithGoogle()}
                onNavigateLibrary={() => handleNavigate('library')}
              />
            )}

            {/* RASI PHALALU, PANCHANGAM, HINDU CALENDAR & FESTIVALS TAB */}
            {activeSection === 'rasi-phalalu' && (
              <RasiPhalaluTab language={language} />
            )}

            {/* FULL VEDIC KUNDALI MATCHING (36 GUNAS ASHTA KOOTA) TAB */}
            {activeSection === 'kundali-matching' && (
              <KundaliMatchingTab language={language} />
            )}

            {/* VASTU SHASTRA END-TO-END GUIDE & SOLUTIONS TAB */}
            {activeSection === 'vastu-shastra' && (
              <VastuShastraTab
                language={language}
                onNavigateDoshaNivarana={() => handleNavigate('dosha-nivarana')}
              />
            )}

            {/* TRADITIONAL INDIAN / VEDIC MEDICINE REMEDIES TAB */}
            {activeSection === 'vedic-medicine' && (
              <VedicMedicineTab language={language} />
            )}

            {/* NATURAL YOGA & SACRED YOGA MUDRAS TAB */}
            {activeSection === 'yoga-mudras' && (
              <YogaMudrasTab language={language} />
            )}

            {/* INTERACTIVE HINDU AUDIO VISUALIZER COMPONENT LIBRARY */}
            {activeSection === 'visualizer' && (
              <SacredVisualizerStudio
                preset={soundPreset}
                isPlaying={isSoundPlaying}
                awaitingGesture={awaitingGesture}
                bpm={soundBpm}
                language={language}
                ext={ext}
                onSelectPreset={(next) => void handleSelectSoundPreset(next)}
                onTogglePlay={() => void handleToggleSoundPlay()}
                onSyncGlobalVisualizerMode={setVisualizerMode}
              />
            )}

            {/* DEDICATED AI BHAJAN & SACRED CHANT CREATOR TAB */}
            {activeSection === 'ai-studio' && (
              <AiDevotionalStudio
                bhajans={allBhajans}
                language={language}
                t={t}
                ext={ext}
                standalone
                onUseComposedBhajan={handleUseComposedBhajan}
                onPlayInstrument={(preset, bpm) =>
                  void handleSelectSoundPreset(preset, bpm)
                }
              />
            )}

            {/* SHRIMAD BHAGAVAD GITA SHLOKAS & SACRED PICTURES TAB */}
            {activeSection === 'bhagavad-gita' && (
              <BhagavadGitaTab
                language={language}
                ext={ext}
                onPlayInstrument={(preset, bpm) =>
                  void handleSelectSoundPreset(preset, bpm)
                }
              />
            )}

            {/* COMPLETE RAMAYANA, MAHABHARATA & GREAT EPICS TAB */}
            {activeSection === 'itihasas-epics' && (
              <ItihasasEpicsTab
                language={language}
                ext={ext}
                onPlayInstrument={(preset, bpm) =>
                  void handleSelectSoundPreset(preset, bpm)
                }
              />
            )}

            {/* ALL VEDAS, UPANISHADS, PURANAS & SHASTRAS SANCTUARY TAB */}
            {activeSection === 'vedas-scriptures' && (
              <SacredScripturesTab
                language={language}
                ext={ext}
                onPlayInstrument={(preset, bpm) =>
                  void handleSelectSoundPreset(preset, bpm)
                }
              />
            )}

            {/* ALL GODS VRATHAM & SHODASHOPACHARA POOJA VIDHANAM TAB */}
            {activeSection === 'vratham-pooja' && (
              <VrathamPoojaTab
                language={language}
                ext={ext}
                onPlayInstrument={(preset, bpm) =>
                  void handleSelectSoundPreset(preset, bpm)
                }
              />
            )}

            {/* DOSHA NIVARANA PUJAS & SACRED SHANTI TEMPLES TAB */}
            {activeSection === 'dosha-nivarana' && (
              <DoshaNivaranaTab
                language={language}
                onPlaySound={(preset) => void handleSelectSoundPreset(preset)}
                onOpenTempleInTeerthayatra={(templeId) => {
                  setTeerthayatraTempleId(templeId);
                  handleNavigate('teerthayatra');
                }}
              />
            )}

            {/* TEERTHAYATRA — ALL-INDIA SACRED TEMPLES, LIVE GOOGLE MAPS & TRAVEL GUIDE TAB */}
            {activeSection === 'teerthayatra' && (
              <TeerthayatraTab
                language={language}
                initialTempleId={teerthayatraTempleId}
                onPlaySound={(preset) => void handleSelectSoundPreset(preset)}
                onNavigateDoshaNivarana={() => handleNavigate('dosha-nivarana')}
              />
            )}
          </>
        )}
      </main>

      <Footer
        branding={branding}
        isOwner={isOwner}
        siteVisibility={sitePublishState.visibility}
        publicStats={publicStats}
        language={language}
        t={t}
        ext={ext}
        homeLabel={homeCopy.navHome}
        onNavigate={handleNavigate}
        onSelectDeity={handleSelectDeityFilter}
        onOpenRating={() => {
          setRatingIsExitPrompt(false);
          setRatingOpen(true);
        }}
        onOpenLogoEditor={() => setLogoEditorOpen(true)}
        onOpenOwnerControls={() => setOwnerControlOpen(true)}
        onOwnerSignIn={() => void handleOwnerSignIn('controls')}
      />

      <OfflineStatusBanner
        coreLibraryCount={CURATED_BHAJANS.length}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <AppSettingsPanel
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        coreLibraryCount={CURATED_BHAJANS.length}
        darkMode={darkMode}
        readingFocus={readingFocus}
        isOwner={isOwner}
        siteVisibility={sitePublishState.visibility}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onToggleReadingFocus={() => setReadingFocus((v) => !v)}
        onOpenSacredIcons={() => setSacredPickerOpenSignal((n) => n + 1)}
        onOpenOwnerControls={() => setOwnerControlOpen(true)}
        onOwnerSignIn={() => void handleOwnerSignIn('controls')}
      />

      <WebpageLanguageTranslator language={language} activeSection={activeSection} />

      <GlobalReadAloudBar language={language} />

      <FloatingSoundControl
        preset={soundPreset}
        isPlaying={isSoundPlaying}
        bpm={soundBpm}
        ext={ext}
        onTogglePlay={() => void handleToggleSoundPlay()}
        onSelectPreset={(next) => void handleSelectSoundPreset(next)}
      />

      {/* Dedicated Floating Visualizer Settings Panel (active whenever the background visualizer is running) */}
      <VisualizerSettingsPanel
        active={isBackgroundVisualizerActive}
        mode={visualizerMode}
        rasa={activeBackgroundRasa}
        settings={bgVisualizerSettings}
        onChangeSettings={setBgVisualizerSettings}
        onChangeMode={setVisualizerMode}
        onToggleBgVisualizer={() => setBgVisualizerEnabled((prev) => !prev)}
      />

      <PublishModal
        open={publishOpen}
        user={user}
        editingBhajan={editingBhajan}
        communityBhajans={communityBhajans}
        initialDraft={aiDraft}
        onClose={() => {
          setPublishOpen(false);
          setEditingBhajan(null);
          setAiDraft(null);
        }}
        onSubmit={handlePublishSubmit}
      />

      <HomeCommentsModal
        open={commentsOpen}
        user={user}
        comments={homeComments}
        onClose={() => setCommentsOpen(false)}
        onAddComment={handleAddHomeComment}
        onDeleteComment={handleDeleteHomeComment}
      />

      <RatingModal
        open={ratingOpen}
        isExitPrompt={ratingIsExitPrompt}
        user={user}
        stats={publicStats}
        existingRating={userRating}
        onClose={() => setRatingOpen(false)}
        onSubmitRating={handleSubmitRating}
      />

      <LogoEditorModal
        open={logoEditorOpen}
        branding={branding}
        isOwner={isOwner}
        onOwnerSignIn={() => void handleOwnerSignIn('logo')}
        onClose={() => setLogoEditorOpen(false)}
        onSave={handleSaveBranding}
      />

      <OwnerSiteControlModal
        open={ownerControlOpen}
        onClose={() => setOwnerControlOpen(false)}
        isOwner={isOwner}
        ownerEmail={user?.email}
        branding={branding}
        publishState={sitePublishState}
        onOwnerSignIn={() => handleOwnerSignIn('controls')}
        onOpenLogoEditor={() => setLogoEditorOpen(true)}
        onSaveSiteUpdate={handleSaveSitePublishUpdate}
        onQuickMakePublic={handleQuickMakePublic}
        onRefreshWebpageForAll={handleOwnerRefreshWebpageForAll}
        onRefreshLocalCacheOnly={handleRefreshLocalCacheOnly}
      />

      {/* Global Instant Search Modal (Ctrl+K / Header Search Button) */}
      {globalSearchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Instant Sanctuary Search"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 backdrop-blur-xs p-3 sm:p-6 pt-10 sm:pt-16 overflow-y-auto"
          onClick={() => setGlobalSearchOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl border border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FFFDF9] dark:bg-[#1B1713] shadow-2xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setGlobalSearchOpen(false)}
              aria-label="Close instant search"
              className="absolute right-3.5 top-3.5 p-1.5 rounded-xl text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] hover:bg-[#F2EDE3] dark:hover:bg-[#2A2520] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <SmartSanctuarySearch
              allBhajans={allBhajans}
              autoFocus
              compactModal
              onNavigate={(section) => {
                setSelectedBhajanId(null);
                handleNavigate(section);
              }}
              onOpenBhajan={(bhajan) => openBhajan(bhajan)}
              onSelectDeity={(deity) => {
                setSelectedBhajanId(null);
                setSelectedDirectoryDeity(deity);
                setActiveSection('deities');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectTemple={(templeId) => {
                setSelectedBhajanId(null);
                setTeerthayatraTempleId(templeId);
                setActiveSection('teerthayatra');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onResultSelected={() => setGlobalSearchOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
