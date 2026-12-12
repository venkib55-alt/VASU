import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  Check,
  Edit3,
  ListMusic,
  Music,
  Play,
  Plus,
  Search,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import {
  BLUEPRINT_LIMITS,
  DEITIES,
  PLAYLIST_THEME_SPECS,
  SOUND_OPTIONS,
  STARTER_PLAYLIST_TEMPLATES,
  type Bhajan,
  type BhajanPlaylist,
  type Deity,
  type PlaylistTheme,
  type SoundPreset,
} from '../types';
import type { LanguageCode, UITranslations } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import { DeitySacredIcon } from '../data/deitySacredSymbols';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';
import { LanguageSelector } from './LanguageSelector';

export interface PlaylistsTabProps {
  playlists: BhajanPlaylist[];
  savedBhajans: Bhajan[];
  allBhajans: Bhajan[];
  savedIdSet: Set<string>;
  isSignedIn: boolean;
  language: LanguageCode;
  t: UITranslations;
  ext: ExtendedUITranslations;
  getDisplayBhajan: (bhajan: Bhajan) => {
    title: string;
    subtitle: string;
    openingVerse: string;
  };
  onChangeLanguage: (lang: LanguageCode) => void;
  onOpenBhajan: (bhajan: Bhajan) => void;
  onCreatePlaylist: (input: {
    id?: string;
    name: string;
    description: string;
    theme: PlaylistTheme;
    preferredSound: SoundPreset;
    bhajanIds?: string[];
  }) => Promise<string | null>;
  onUpdatePlaylist: (
    playlistId: string,
    updates: {
      name: string;
      description: string;
      theme: PlaylistTheme;
      preferredSound: SoundPreset;
      bhajanIds: string[];
    }
  ) => Promise<void>;
  onDeletePlaylist: (playlistId: string) => Promise<void>;
  onToggleBhajanInPlaylist: (
    playlistId: string,
    bhajan: Bhajan,
    alsoSaveIfUnsaved?: boolean
  ) => Promise<void>;
  onAutoGroupSaved: () => Promise<number>;
  onPlayWithSound: (preset: SoundPreset) => void;
  onSignIn: () => void;
  onNavigateLibrary: () => void;
}

const PLAYLISTS_HEADING_BY_LANG: Partial<
  Record<LanguageCode, { kicker: string; title: string; subtitle: string }>
> = {
  en: {
    kicker: 'Personal Devotional Collections',
    title: 'Bhajan Playlists',
    subtitle:
      'Group your saved bhajans into themed prayer sequences—such as Morning Chants, Evening Aarti, or Meditation Music—and pair each collection with a sacred instrument.',
  },
  hi: {
    kicker: 'व्यक्तिगत भक्ति संग्रह',
    title: 'भजन प्लेलिस्ट',
    subtitle:
      'अपने सहेजे गए भजनों को प्रातःकालीन मंत्र, संध्या आरती या ध्यान संगीत जैसे विषयगत संग्रहों में व्यवस्थित करें।',
  },
  te: {
    kicker: 'వ్యక్తిగత భక్తి సంకలనాలు',
    title: 'భజన ప్లేలిస్ట్‌లు',
    subtitle:
      'మీరు సేవ్ చేసిన భజనలను ప్రభాత స్తోత్రాలు, సంధ్యా ఆరతి లేదా ధ్యాన సంగీతం వంటి విభాగాలుగా అమర్చుకోండి.',
  },
  ta: {
    kicker: 'தனிப்பட்ட பக்தி தொகுப்புகள்',
    title: 'பஜனை பட்டியல்கள்',
    subtitle:
      'சேமித்த பஜனைகளை காலை மந்திரங்கள், மாலை ஆரத்தி அல்லது தியான இசை போன்ற தொகுப்புகளாக ஒருங்கிணைக்கவும்.',
  },
  kn: {
    kicker: 'ವೈಯಕ್ತಿಕ ಭಕ್ತಿ ಸಂಗ್ರಹಗಳು',
    title: 'ಭಜನೆ ಪ್ಲೇಲಿಸ್ಟ್‌ಗಳು',
    subtitle:
      'ನಿಮ್ಮ ಉಳಿಸಿದ ಭಜನೆಗಳನ್ನು ಪ್ರಭಾತ ಸ್ತೋತ್ರಗಳು, ಸಂಧ್ಯಾ ಆರತಿ ಅಥವಾ ಧ್ಯಾನ ಸಂಗೀತದಂತಹ ಗುಂಪುಗಳಲ್ಲಿ ಜೋಡಿಸಿ.',
  },
  ml: {
    kicker: 'വ്യക്തിഗത ഭക്തി സമാഹാരങ്ങൾ',
    title: 'ഭജന പ്ലേലിസ്റ്റുകൾ',
    subtitle:
      'സേവ് ചെയ്ത ഭജനകൾ പ്രഭാത മന്ത്രങ്ങൾ, സന്ധ്യാ ആരതി, ധ്യാന സംഗീതം തുടങ്ങിയ വിഭാഗങ്ങളായി ക്രമീകരിക്കുക.',
  },
  mr: {
    kicker: 'वैयक्तिक भक्ती संग्रह',
    title: 'भजन प्लेलिस्ट',
    subtitle:
      'तुमची जतन केलेली भजने प्रभात स्तोत्रे, संध्या आरती किंवा ध्यान संगीत अशा संकलनांमध्ये गटबद्ध करा.',
  },
  gu: {
    kicker: 'વ્યક્તિગત ભક્તિ સંગ્રહ',
    title: 'ભજન પ્લેલિસ્ટ્સ',
    subtitle:
      'તમારા સાચવેલા ભજનોને પ્રભાત મંત્રો, સંધ્યા આરતી અથવા ધ્યાન સંગીત જેવા સંગ્રહોમાં ગોઠવો.',
  },
  bn: {
    kicker: 'ব্যক্তিগত ভক্তি সংকলন',
    title: 'ভজন প্লেলিস্ট',
    subtitle:
      'আপনার সংরক্ষিত ভজনগুলো প্রাতঃকালীন মন্ত্র, সন্ধ্যা আরতি বা ধ্যান সংগীতের মতো সংকলনে সাজান।',
  },
  pa: {
    kicker: 'ਨਿੱਜੀ ਭਗਤੀ ਸੰਗ੍ਰਹਿ',
    title: 'ਭਜਨ ਪਲੇਲਿਸਟਾਂ',
    subtitle:
      'ਆਪਣੇ ਸੇਵ ਕੀਤੇ ਭਜਨਾਂ ਨੂੰ ਸਵੇਰ ਦੇ ਮੰਤਰ, ਸ਼ਾਮ ਦੀ ਆਰਤੀ ਜਾਂ ਧਿਆਨ ਸੰਗੀਤ ਵਰਗੇ ਸੰਗ੍ਰਹਿਆਂ ਵਿੱਚ ਸਮੂਹਬੱਧ ਕਰੋ।',
  },
  or: {
    kicker: 'ବ୍ୟକ୍ତିଗତ ଭକ୍ତି ସଂଗ୍ରହ',
    title: 'ଭଜନ ପ୍ଲେଲିଷ୍ଟ',
    subtitle:
      'ଆପଣଙ୍କ ସଞ୍ଚିତ ଭଜନଗୁଡ଼ିକୁ ପ୍ରଭାତ ସ୍ତୋତ୍ର, ସନ୍ଧ୍ୟା ଆଳତି କିମ୍ବା ଧ୍ୟାନ ସଙ୍ଗୀତ ଭାବେ ସଜାନ୍ତୁ।',
  },
  as: {
    kicker: 'ব্যক্তিগত ভক্তি সংগ্ৰহ',
    title: 'ভজন প্লেলিষ্ট',
    subtitle:
      'আপোনাৰ সংৰক্ষিত ভজনসমূহ প্ৰভাতী মন্ত্ৰ, সন্ধিয়াৰ আৰতি বা ধ্যান সংগীতৰ সংকলনত সজাওক।',
  },
  sa: {
    kicker: 'वैयक्तिक भक्तिसङ्ग्रहः',
    title: 'भजन-सङ्ग्रहसूची',
    subtitle:
      'सञ्चितानि भजनानि सुप्रभातस्तोत्र-सन्ध्यारति-ध्यानसङ्गीतादिषु वर्गेषु व्यवस्थितं कुरुत।',
  },
  ur: {
    kicker: 'ذاتی بھکتی مجموعے',
    title: 'بھجن پلے لسٹس',
    subtitle:
      'اپنے محفوظ کردہ بھجنوں کو صبح کے منتر، شام کی آرتی یا مراقبہ موسیقی جیسے مجموعوں میں ترتیب دیں۔',
  },
};

function getThemeSpec(theme: PlaylistTheme) {
  return (
    PLAYLIST_THEME_SPECS.find((s) => s.id === theme) || PLAYLIST_THEME_SPECS[5]
  );
}

export function PlaylistsTab({
  playlists,
  savedBhajans,
  allBhajans,
  savedIdSet,
  isSignedIn,
  language,
  t,
  ext,
  getDisplayBhajan,
  onChangeLanguage,
  onOpenBhajan,
  onCreatePlaylist,
  onUpdatePlaylist,
  onDeletePlaylist,
  onToggleBhajanInPlaylist,
  onAutoGroupSaved,
  onPlayWithSound,
  onSignIn,
  onNavigateLibrary,
}: PlaylistsTabProps) {
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(
    () => playlists[0]?.id ?? null
  );
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerSource, setPickerSource] = useState<'saved' | 'library'>('saved');
  const [pickerSearch, setPickerSearch] = useState('');
  const [playlistTabSearch, setPlaylistTabSearch] = useState('');
  const [pickerDeity, setPickerDeity] = useState<Deity | 'All'>('All');

  const [modalMode, setModalMode] = useState<'create' | 'edit' | null>(null);
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formTheme, setFormTheme] = useState<PlaylistTheme>('morning-chants');
  const [formSound, setFormSound] = useState<SoundPreset>('bansuri');
  const [formError, setFormError] = useState<string | null>(null);
  const [formBusy, setFormBusy] = useState(false);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  // Keep selectedPlaylistId valid whenever playlists change
  useEffect(() => {
    if (playlists.length === 0) {
      setSelectedPlaylistId(null);
      return;
    }
    if (!selectedPlaylistId || !playlists.some((p) => p.id === selectedPlaylistId)) {
      setSelectedPlaylistId(playlists[0].id);
    }
  }, [playlists, selectedPlaylistId]);

  // Clear transient status notices
  useEffect(() => {
    if (!statusNotice) return;
    const timer = window.setTimeout(() => setStatusNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [statusNotice]);

  // Close create/edit modal on Escape
  useEffect(() => {
    if (!modalMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalMode(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalMode]);

  const heading =
    PLAYLISTS_HEADING_BY_LANG[language] ?? PLAYLISTS_HEADING_BY_LANG.en!;

  const bhajanById = useMemo(() => {
    const map = new Map<string, Bhajan>();
    for (const b of allBhajans) {
      map.set(b.id, b);
    }
    return map;
  }, [allBhajans]);

  const filteredPlaylists = useMemo(() => {
    const q = playlistTabSearch.trim().toLowerCase();
    if (!q) return playlists;
    return playlists.filter((pl) => {
      const spec = getThemeSpec(pl.theme);
      const trackText = pl.bhajanIds
        .map((id) => {
          const item = bhajanById.get(id);
          return item ? `${item.title} ${item.deity} ${item.poet}` : '';
        })
        .join(' ');
      return `${pl.name} ${pl.description} ${spec.label} ${spec.sanskrit} ${pl.preferredSound} ${trackText}`
        .toLowerCase()
        .includes(q);
    });
  }, [playlists, playlistTabSearch, bhajanById]);

  const activePlaylist = useMemo(
    () =>
      filteredPlaylists.find((p) => p.id === selectedPlaylistId) ||
      filteredPlaylists[0] ||
      playlists[0] ||
      null,
    [filteredPlaylists, playlists, selectedPlaylistId]
  );

  const activePlaylistBhajans = useMemo(() => {
    if (!activePlaylist) return [];
    const resolved: Bhajan[] = [];
    for (const id of activePlaylist.bhajanIds) {
      const found = bhajanById.get(id);
      if (found) resolved.push(found);
    }
    return resolved;
  }, [activePlaylist, bhajanById]);

  const totalReadMinutes = useMemo(
    () =>
      activePlaylistBhajans.reduce(
        (sum, b) => sum + Math.max(1, Number(b.readTimeMinutes || 3)),
        0
      ),
    [activePlaylistBhajans]
  );

  const missingStarterTemplates = useMemo(() => {
    const existingThemes = new Set(playlists.map((p) => p.theme));
    const existingNames = new Set(
      playlists.map((p) => p.name.trim().toLowerCase())
    );
    return STARTER_PLAYLIST_TEMPLATES.filter(
      (tpl) =>
        !existingThemes.has(tpl.theme) &&
        !existingNames.has(tpl.name.trim().toLowerCase())
    );
  }, [playlists]);

  const pickerPool = useMemo(() => {
    const base = pickerSource === 'saved' ? savedBhajans : allBhajans;
    const q = pickerSearch.trim().toLowerCase();
    return base.filter((b) => {
      if (pickerDeity !== 'All' && b.deity !== pickerDeity) return false;
      if (!q) return true;
      const disp = getDisplayBhajan(b);
      return (
        disp.title.toLowerCase().includes(q) ||
        b.title.toLowerCase().includes(q) ||
        b.deity.toLowerCase().includes(q) ||
        b.poet.toLowerCase().includes(q) ||
        b.mood.toLowerCase().includes(q)
      );
    });
  }, [pickerSource, savedBhajans, allBhajans, pickerDeity, pickerSearch, getDisplayBhajan]);

  const openCreateModal = (presetTheme?: PlaylistTheme) => {
    const chosenTheme = presetTheme || 'morning-chants';
    const spec = getThemeSpec(chosenTheme);
    setFormTheme(chosenTheme);
    setFormName(presetTheme ? spec.label : '');
    setFormDescription(presetTheme ? spec.defaultDescription : '');
    setFormSound(spec.defaultSound);
    setFormError(null);
    setModalMode('create');
  };

  const openEditModal = (playlist: BhajanPlaylist) => {
    setFormTheme(playlist.theme);
    setFormName(playlist.name);
    setFormDescription(playlist.description);
    setFormSound(playlist.preferredSound);
    setFormError(null);
    setModalMode('edit');
  };

  const handleSelectModalTheme = (theme: PlaylistTheme) => {
    setFormTheme(theme);
    const spec = getThemeSpec(theme);
    setFormSound(spec.defaultSound);
    if (modalMode === 'create') {
      const isDefaultName =
        !formName.trim() ||
        PLAYLIST_THEME_SPECS.some((s) => s.label === formName.trim());
      if (isDefaultName && theme !== 'custom') {
        setFormName(spec.label);
      }
      const isDefaultDesc =
        !formDescription.trim() ||
        PLAYLIST_THEME_SPECS.some(
          (s) => s.defaultDescription === formDescription.trim()
        );
      if (isDefaultDesc) {
        setFormDescription(spec.defaultDescription);
      }
    }
  };

  const handleSubmitModal = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formName
      .trim()
      .slice(0, BLUEPRINT_LIMITS.playlistName.max);
    const trimmedDesc = formDescription
      .trim()
      .slice(0, BLUEPRINT_LIMITS.playlistDescription.max);

    if (trimmedName.length < BLUEPRINT_LIMITS.playlistName.min) {
      setFormError('Please enter a playlist name.');
      return;
    }

    setFormBusy(true);
    setFormError(null);
    try {
      if (modalMode === 'create') {
        const createdId = await onCreatePlaylist({
          name: trimmedName,
          description: trimmedDesc,
          theme: formTheme,
          preferredSound: formSound,
          bhajanIds: [],
        });
        if (createdId) {
          setSelectedPlaylistId(createdId);
          setStatusNotice(`Created playlist "${trimmedName}".`);
        }
      } else if (modalMode === 'edit' && activePlaylist) {
        await onUpdatePlaylist(activePlaylist.id, {
          name: trimmedName,
          description: trimmedDesc,
          theme: formTheme,
          preferredSound: formSound,
          bhajanIds: activePlaylist.bhajanIds,
        });
        setStatusNotice(`Updated "${trimmedName}".`);
      }
      setModalMode(null);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Unable to save playlist.'
      );
    } finally {
      setFormBusy(false);
    }
  };

  const handleQuickCreateStarter = async (
    tpl: (typeof STARTER_PLAYLIST_TEMPLATES)[number]
  ) => {
    const spec = getThemeSpec(tpl.theme);
    // Automatically include any saved bhajans that match the starter theme mood
    const matchedSavedIds = savedBhajans
      .filter((b) => spec.matchingMoods.includes(b.mood))
      .map((b) => b.id)
      .slice(0, BLUEPRINT_LIMITS.playlistMaxItems);

    const newId = await onCreatePlaylist({
      id: tpl.id,
      name: tpl.name,
      description: tpl.description,
      theme: tpl.theme,
      preferredSound: tpl.preferredSound,
      bhajanIds: matchedSavedIds,
    });
    if (newId) {
      setSelectedPlaylistId(newId);
      setStatusNotice(
        matchedSavedIds.length > 0
          ? `Created "${tpl.name}" with ${matchedSavedIds.length} matching saved bhajan${matchedSavedIds.length === 1 ? '' : 's'}.`
          : `Created "${tpl.name}".`
      );
    }
  };

  const handleMoveBhajan = async (index: number, direction: -1 | 1) => {
    if (!activePlaylist) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= activePlaylist.bhajanIds.length) return;
    const nextIds = [...activePlaylist.bhajanIds];
    const [moved] = nextIds.splice(index, 1);
    nextIds.splice(targetIdx, 0, moved);
    await onUpdatePlaylist(activePlaylist.id, {
      name: activePlaylist.name,
      description: activePlaylist.description,
      theme: activePlaylist.theme,
      preferredSound: activePlaylist.preferredSound,
      bhajanIds: nextIds,
    });
  };

  const handleDeleteConfirm = async (playlist: BhajanPlaylist) => {
    await onDeletePlaylist(playlist.id);
    setConfirmDeleteId(null);
    setStatusNotice(`Deleted playlist "${playlist.name}".`);
  };

  const handleAutoGroupClick = async () => {
    const addedCount = await onAutoGroupSaved();
    if (addedCount > 0) {
      setStatusNotice(
        `Organized ${addedCount} saved bhajan${addedCount === 1 ? '' : 's'} into Morning Chants, Evening Aarti, and Meditation Music.`
      );
    } else if (savedBhajans.length === 0) {
      setStatusNotice(
        'Save a few bhajans first—or open "Add Bhajans" → "All Library" to add directly.'
      );
    } else {
      setStatusNotice('All saved bhajans are already organized in your playlists.');
    }
  };

  const activeSessionSourceId = activePlaylist
    ? `playlist-session-${activePlaylist.id}`
    : '';
  const isSessionPlaying =
    Boolean(activeSessionSourceId) &&
    speechSnap.isActive &&
    speechSnap.sourceId === activeSessionSourceId;

  const handleTogglePlaySession = () => {
    if (!activePlaylist || activePlaylistBhajans.length === 0) return;

    if (isSessionPlaying) {
      sacredSpeechReader.stop();
      return;
    }

    if (activePlaylist.preferredSound !== 'off') {
      onPlayWithSound(activePlaylist.preferredSound);
    }

    const combinedRecitation = activePlaylistBhajans
      .map((b, idx) => {
        const disp = getDisplayBhajan(b);
        const verse = (b.lyricsOriginal || b.lyricsTransliteration || disp.openingVerse).trim();
        return `${idx + 1}. ${disp.title}.\n${verse}`;
      })
      .join('\n\n');

    sacredSpeechReader.readText({
      sourceId: activeSessionSourceId,
      title: activePlaylist.name,
      text: combinedRecitation,
      language,
    });
  };

  const handlePlaySingleTrack = (bhajan: Bhajan) => {
    const trackSourceId = `playlist-track-${bhajan.id}`;
    if (speechSnap.isActive && speechSnap.sourceId === trackSourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const disp = getDisplayBhajan(bhajan);
    sacredSpeechReader.readText({
      sourceId: trackSourceId,
      title: disp.title,
      text: `${disp.title}.\n${bhajan.lyricsOriginal || bhajan.lyricsTransliteration}`,
      language,
    });
  };

  const playableSoundOptions = useMemo(() => SOUND_OPTIONS, []);

  return (
    <section
      aria-label={heading.title}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-8"
    >
      {/* Curatorial Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4DDD0] dark:border-[#2C2722]">
        <div className="max-w-2xl">
          <p className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B] mb-2.5">
            {heading.kicker}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F4EFE6]">
            {heading.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            {heading.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <LanguageSelector
            id="playlists-language-selector"
            value={language}
            onChange={onChangeLanguage}
            label={t.translateWebsite}
          />
          <button
            type="button"
            onClick={() => openCreateModal()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            New Playlist
          </button>
        </div>
      </div>

      {/* Transient Feedback Notice */}
      {statusNotice && (
        <div
          role="status"
          className="rounded-xl border border-[#C69338]/40 bg-[#FAF4E8] dark:bg-[#231D15] px-4 py-3 flex items-center justify-between gap-3 text-sm text-[#1C1917] dark:text-[#F4EFE6]"
        >
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            aria-label="Dismiss message"
            className="text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Top-Level Playlists Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-xl">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <label htmlFor="playlists-tab-search" className="sr-only">
            Search playlists, themes, instruments, or bhajan tracks
          </label>
          <input
            id="playlists-tab-search"
            type="search"
            value={playlistTabSearch}
            onChange={(e) => setPlaylistTabSearch(e.target.value)}
            placeholder="Search your playlists, themes, sacred instruments, or bhajans inside playlists..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
          />
          {playlistTabSearch && (
            <button
              type="button"
              aria-label="Clear playlist search"
              onClick={() => setPlaylistTabSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
          Showing {filteredPlaylists.length} of {playlists.length} collections
        </p>
      </div>

      {/* Two-Column Curatorial Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Playlist Collection Rail */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Your Collections ({filteredPlaylists.length})
            </h2>
            {savedBhajans.length > 0 && (
              <button
                type="button"
                onClick={() => void handleAutoGroupClick()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Auto-group saved
              </button>
            )}
          </div>

          {/* Playlist Cards List */}
          <div className="space-y-2.5">
            {filteredPlaylists.length === 0 ? (
              <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4 text-xs text-[#78716C] dark:text-[#A8A095] space-y-2">
                <p>No playlists match “{playlistTabSearch}”.</p>
                <button
                  type="button"
                  onClick={() => setPlaylistTabSearch('')}
                  className="text-[#B53708] dark:text-[#E06A3B] font-medium hover:underline cursor-pointer"
                >
                  Clear search
                </button>
              </div>
            ) : (
              filteredPlaylists.map((pl) => {
              const selected = activePlaylist?.id === pl.id;
              const spec = getThemeSpec(pl.theme);
              const validCount = pl.bhajanIds.filter((id) =>
                bhajanById.has(id)
              ).length;
              const mins = pl.bhajanIds.reduce((sum, id) => {
                const item = bhajanById.get(id);
                return sum + (item ? Math.max(1, item.readTimeMinutes || 3) : 0);
              }, 0);
              const soundName =
                ext.instrumentLabels[pl.preferredSound] ||
                SOUND_OPTIONS.find((s) => s.id === pl.preferredSound)?.label ||
                'Silent';

              return (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => {
                    setSelectedPlaylistId(pl.id);
                    setConfirmDeleteId(null);
                  }}
                  className={`w-full text-left rounded-2xl border p-4 transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#B53708] dark:border-[#E06A3B] bg-white dark:bg-[#1B1815]'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#171411] hover:border-[#C69338]'
                  }`}
                >
                  <p className="text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B]">
                    {spec.sanskrit}
                  </p>
                  <p className="mt-1 font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                    {pl.name}
                  </p>
                  <p className="mt-1.5 text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
                    {validCount} {validCount === 1 ? 'hymn' : 'hymns'}
                    {mins > 0 ? ` · ${mins} min` : ''}
                    {pl.preferredSound !== 'off' ? ` · ${soundName}` : ''}
                  </p>
                </button>
              );
            })
            )}
          </div>

          {/* One-Click Starter Theme Creation (if any starter collection was deleted or missing) */}
          {missingStarterTemplates.length > 0 && (
            <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-2.5">
              <p className="text-xs font-medium text-[#78716C] dark:text-[#A8A095]">
                Quick-start themed collections
              </p>
              <div className="flex flex-wrap gap-2">
                {missingStarterTemplates.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => void handleQuickCreateStarter(tpl)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3 h-3 text-[#B53708] dark:text-[#E06A3B]" />
                    {tpl.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Persistence & Saved Shelf Footnote */}
          <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] text-xs text-[#78716C] dark:text-[#A8A095] space-y-2">
            <p className="tabular-nums">
              Saved bhajans shelf: {savedBhajans.length}{' '}
              {savedBhajans.length === 1 ? 'hymn' : 'hymns'}
            </p>
            {isSignedIn ? (
              <p>Your playlists sync privately with your signed-in account.</p>
            ) : (
              <p>
                Saved locally on this device.{' '}
                <button
                  type="button"
                  onClick={onSignIn}
                  className="text-[#B53708] dark:text-[#E06A3B] font-medium hover:underline cursor-pointer"
                >
                  Sign in with Google
                </button>{' '}
                to sync across devices.
              </p>
            )}
          </div>
        </aside>

        {/* Right Column: Active Playlist Workspace */}
        <div className="lg:col-span-8">
          {!activePlaylist ? (
            <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-10 text-center space-y-4">
              <ListMusic className="w-8 h-8 mx-auto text-[#B53708] dark:text-[#E06A3B]" />
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Create Your First Devotional Playlist
              </h2>
              <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] max-w-md mx-auto">
                Organize saved hymns for your morning prayers, evening aarti, or deep meditation sessions.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                {STARTER_PLAYLIST_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => void handleQuickCreateStarter(tpl)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#B53708] text-sm font-medium text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {tpl.name}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
              {/* Active Playlist Detail Header */}
              <div className="p-6 sm:p-7 border-b border-[#E4DDD0] dark:border-[#2C2722] space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
                      {getThemeSpec(activePlaylist.theme).sanskrit} ·{' '}
                      {getThemeSpec(activePlaylist.theme).label}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {activePlaylist.name}
                    </h2>
                    {activePlaylist.description && (
                      <p className="mt-2 text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed max-w-2xl">
                        {activePlaylist.description}
                      </p>
                    )}
                    <p className="mt-3 text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
                      {activePlaylistBhajans.length}{' '}
                      {activePlaylistBhajans.length === 1 ? 'hymn' : 'hymns'}
                      {totalReadMinutes > 0 ? ` · ${totalReadMinutes} min total` : ''}
                      {activePlaylist.preferredSound !== 'off'
                        ? ` · Paired with ${
                            ext.instrumentLabels[activePlaylist.preferredSound] ||
                            SOUND_OPTIONS.find(
                              (s) => s.id === activePlaylist.preferredSound
                            )?.label ||
                            activePlaylist.preferredSound
                          }`
                        : ''}
                    </p>
                  </div>

                  {/* Edit & Delete Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(activePlaylist)}
                      aria-label={`Edit ${activePlaylist.name}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] hover:border-[#C69338] transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>

                    {confirmDeleteId === activePlaylist.id ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleDeleteConfirm(activePlaylist)}
                          className="px-3 py-2 rounded-xl bg-[#991B1B] text-white text-xs font-medium hover:bg-[#7F1D1D] cursor-pointer"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs text-[#57534E] dark:text-[#BDB5AA] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(activePlaylist.id)}
                        aria-label={`Delete ${activePlaylist.name}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#78716C] hover:text-[#991B1B] hover:border-[#991B1B]/40 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>

                {/* Primary Action Bar */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    disabled={activePlaylistBhajans.length === 0}
                    onClick={handleTogglePlaySession}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                      activePlaylistBhajans.length === 0
                        ? 'bg-[#EFEAE0] dark:bg-[#26211C] text-[#A8A095] cursor-not-allowed'
                        : isSessionPlaying
                          ? 'bg-[#1C1917] text-white dark:bg-[#F4EFE6] dark:text-[#141210] cursor-pointer'
                          : 'bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] cursor-pointer'
                    }`}
                  >
                    {isSessionPlaying ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        Stop Chanting Session
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        Start Chanting Session
                      </>
                    )}
                  </button>

                  {activePlaylist.preferredSound !== 'off' && (
                    <button
                      type="button"
                      onClick={() => onPlayWithSound(activePlaylist.preferredSound)}
                      className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Music className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                      Play{' '}
                      {ext.instrumentLabels[activePlaylist.preferredSound] ||
                        activePlaylist.preferredSound}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setPickerOpen((prev) => !prev);
                      setPickerSource(savedBhajans.length > 0 ? 'saved' : 'library');
                    }}
                    className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      pickerOpen
                        ? 'border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] bg-[#B53708]/[0.06]'
                        : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    {pickerOpen ? 'Done Adding' : 'Add Bhajans'}
                  </button>
                </div>
              </div>

              {/* Expandable Saved / Library Bhajan Picker */}
              {pickerOpen && (
                <div className="p-5 sm:p-6 bg-[#FAF7F2] dark:bg-[#161310] border-b border-[#E4DDD0] dark:border-[#2C2722] space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Choose bhajan source"
                      className="inline-flex items-center p-1 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] self-start"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={pickerSource === 'saved'}
                        onClick={() => setPickerSource('saved')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          pickerSource === 'saved'
                            ? 'bg-[#B53708] text-white dark:bg-[#C94414]'
                            : 'text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                        }`}
                      >
                        Saved Bhajans ({savedBhajans.length})
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={pickerSource === 'library'}
                        onClick={() => setPickerSource('library')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          pickerSource === 'library'
                            ? 'bg-[#B53708] text-white dark:bg-[#C94414]'
                            : 'text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                        }`}
                      >
                        Full Library ({allBhajans.length})
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative flex-1 sm:flex-initial">
                        <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={pickerSearch}
                          onChange={(e) => setPickerSearch(e.target.value)}
                          placeholder="Search bhajans..."
                          className="w-full sm:w-48 pl-8 pr-3 py-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
                        />
                      </div>

                      <select
                        value={pickerDeity}
                        onChange={(e) =>
                          setPickerDeity(e.target.value as Deity | 'All')
                        }
                        aria-label="Filter bhajans by deity"
                        className="px-2.5 py-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs text-[#1C1917] dark:text-[#F4EFE6] cursor-pointer focus:outline-none focus:border-[#B53708]"
                      >
                        <option value="All">All Deities</option>
                        {DEITIES.map((d) => (
                          <option key={d} value={d}>
                            {t.deities[d]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {pickerSource === 'saved' && savedBhajans.length === 0 ? (
                    <div className="py-6 text-center space-y-2">
                      <p className="text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                        You have not bookmarked any bhajans yet.
                      </p>
                      <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                        Switch to Full Library to save and add hymns directly into “
                        {activePlaylist.name}”.
                      </p>
                      <button
                        type="button"
                        onClick={() => setPickerSource('library')}
                        className="mt-2 px-3.5 py-1.5 rounded-lg bg-[#B53708] text-white text-xs font-medium cursor-pointer"
                      >
                        Browse Full Library
                      </button>
                    </div>
                  ) : pickerPool.length === 0 ? (
                    <p className="py-5 text-center text-xs text-[#78716C] dark:text-[#A8A095]">
                      No bhajans match your current filter.
                    </p>
                  ) : (
                    <div className="max-h-72 overflow-y-auto divide-y divide-[#E4DDD0]/70 dark:divide-[#2C2722] rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815]">
                      {pickerPool.map((bhajan) => {
                        const inPlaylist = activePlaylist.bhajanIds.includes(
                          bhajan.id
                        );
                        const isSaved = savedIdSet.has(bhajan.id);
                        const disp = getDisplayBhajan(bhajan);
                        return (
                          <div
                            key={bhajan.id}
                            className="px-4 py-3 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="text-[#B53708] dark:text-[#E06A3B] shrink-0">
                                <DeitySacredIcon
                                  deity={bhajan.deity}
                                  className="w-4 h-4"
                                />
                              </span>
                              <div className="min-w-0">
                                <p className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                                  {disp.title}
                                </p>
                                <p className="text-[11px] text-[#78716C] dark:text-[#A8A095] truncate">
                                  {t.deities[bhajan.deity]} ·{' '}
                                  {t.categories[bhajan.category]} ·{' '}
                                  {t.moods[bhajan.mood]}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                void onToggleBhajanInPlaylist(
                                  activePlaylist.id,
                                  bhajan,
                                  !isSaved
                                )
                              }
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                                inPlaylist
                                  ? 'bg-[#B53708] text-white dark:bg-[#C94414]'
                                  : 'border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
                              }`}
                            >
                              {inPlaylist ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  Added
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  {isSaved ? 'Add' : 'Save & Add'}
                                </>
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Ordered Playlist Tracklist */}
              <div className="p-6 sm:p-7">
                {activePlaylistBhajans.length === 0 ? (
                  <div className="py-10 text-center space-y-3 max-w-md mx-auto">
                    <Bookmark className="w-7 h-7 mx-auto text-[#C69338]" />
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      This collection is ready for hymns
                    </h3>
                    <p className="text-sm text-[#57534E] dark:text-[#BDB5AA]">
                      {savedBhajans.length > 0
                        ? `Add from your ${savedBhajans.length} saved bhajan${savedBhajans.length === 1 ? '' : 's'} or let us auto-group them by devotional mood.`
                        : 'Save bhajans from the library or add directly from the full archive below.'}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setPickerOpen(true);
                          setPickerSource(
                            savedBhajans.length > 0 ? 'saved' : 'library'
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B53708] text-white text-xs sm:text-sm font-medium hover:bg-[#962D06] cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        {savedBhajans.length > 0
                          ? 'Add Saved Bhajans'
                          : 'Add from Full Library'}
                      </button>

                      {savedBhajans.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => void handleAutoGroupClick()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                          Auto-Group Saved
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={onNavigateLibrary}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] cursor-pointer"
                        >
                          Explore Bhajan Library
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <ol className="divide-y divide-[#E4DDD0]/80 dark:divide-[#2C2722]">
                    {activePlaylistBhajans.map((bhajan, idx) => {
                      const disp = getDisplayBhajan(bhajan);
                      const trackPlaying =
                        speechSnap.isActive &&
                        speechSnap.sourceId === `playlist-track-${bhajan.id}`;

                      return (
                        <li
                          key={bhajan.id}
                          className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <span className="mt-0.5 text-xs font-medium text-[#78716C] dark:text-[#A8A095] tabular-nums w-6 shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>

                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => onOpenBhajan(bhajan)}
                                className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6] hover:text-[#B53708] dark:hover:text-[#E06A3B] text-left transition-colors cursor-pointer leading-snug"
                              >
                                {disp.title}
                              </button>
                              <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A095] flex items-center flex-wrap gap-1.5">
                                <span className="inline-flex items-center gap-1 text-[#B53708] dark:text-[#E06A3B] font-medium">
                                  <DeitySacredIcon
                                    deity={bhajan.deity}
                                    className="w-3.5 h-3.5"
                                  />
                                  {t.deities[bhajan.deity]}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{t.categories[bhajan.category]}</span>
                                <span aria-hidden="true">·</span>
                                <span>{bhajan.poet}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">
                                  {bhajan.readTimeMinutes || 3} min
                                </span>
                              </p>
                              <p className="mt-1.5 font-serif italic text-sm text-[#57534E] dark:text-[#BDB5AA] line-clamp-1">
                                “{disp.openingVerse}”
                              </p>
                            </div>
                          </div>

                          {/* Track Controls: Read Aloud, Reorder Up/Down, Remove */}
                          <div className="flex items-center gap-1.5 pl-9 sm:pl-0 shrink-0">
                            <button
                              type="button"
                              onClick={() => handlePlaySingleTrack(bhajan)}
                              aria-label={
                                trackPlaying
                                  ? `Stop reading ${disp.title}`
                                  : `Read ${disp.title} aloud`
                              }
                              className={`p-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                                trackPlaying
                                  ? 'border-[#B53708] bg-[#B53708] text-white'
                                  : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] hover:border-[#B53708]'
                              }`}
                            >
                              {trackPlaying ? (
                                <Square className="w-3.5 h-3.5 fill-current" />
                              ) : (
                                <Volume2 className="w-3.5 h-3.5" />
                              )}
                            </button>

                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => void handleMoveBhajan(idx, -1)}
                              aria-label={`Move ${disp.title} up`}
                              className="p-2 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              disabled={idx === activePlaylistBhajans.length - 1}
                              onClick={() => void handleMoveBhajan(idx, 1)}
                              aria-label={`Move ${disp.title} down`}
                              className="p-2 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                void onToggleBhajanInPlaylist(
                                  activePlaylist.id,
                                  bhajan,
                                  false
                                )
                              }
                              aria-label={`Remove ${disp.title} from ${activePlaylist.name}`}
                              className="p-2 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-[#78716C] hover:text-[#991B1B] hover:border-[#991B1B]/40 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create / Edit Playlist Modal */}
      {modalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="playlist-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
          onClick={() => setModalMode(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between">
              <h2
                id="playlist-modal-title"
                className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]"
              >
                {modalMode === 'create'
                  ? 'Create Devotional Playlist'
                  : 'Edit Playlist Details'}
              </h2>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitModal} className="p-6 space-y-5">
              {/* Theme Archetype Selector */}
              <div>
                <p className="text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] mb-2">
                  Collection Theme
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PLAYLIST_THEME_SPECS.map((spec) => {
                    const active = formTheme === spec.id;
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => handleSelectModalTheme(spec.id)}
                        className={`px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#B53708] dark:border-[#E06A3B] bg-[#B53708]/[0.07]'
                            : 'border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#C69338]'
                        }`}
                      >
                        <p className="text-[10px] text-[#B53708] dark:text-[#E06A3B]">
                          {spec.sanskrit}
                        </p>
                        <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                          {spec.label}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Playlist Name */}
              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#1C1917] dark:text-[#F4EFE6]">
                    Playlist Name
                  </span>
                  <span className="text-[#78716C] dark:text-[#A8A095] tabular-nums">
                    {formName.length}/{BLUEPRINT_LIMITS.playlistName.max}
                  </span>
                </div>
                <input
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.playlistName.max}
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g., Morning Chants, Evening Aarti, Meditation Music"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
                />
              </label>

              {/* Description */}
              <label className="block space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-[#1C1917] dark:text-[#F4EFE6]">
                    Description (optional)
                  </span>
                  <span className="text-[#78716C] dark:text-[#A8A095] tabular-nums">
                    {formDescription.length}/
                    {BLUEPRINT_LIMITS.playlistDescription.max}
                  </span>
                </div>
                <textarea
                  rows={2}
                  maxLength={BLUEPRINT_LIMITS.playlistDescription.max}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Describe the mood or time of day for this collection..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] resize-none"
                />
              </label>

              {/* Paired Sacred Instrument */}
              <label className="block space-y-1.5">
                <span className="block text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                  Paired Devotional Instrument
                </span>
                <select
                  value={formSound}
                  onChange={(e) => setFormSound(e.target.value as SoundPreset)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] cursor-pointer focus:outline-none focus:border-[#B53708]"
                >
                  {playableSoundOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {ext.instrumentLabels[opt.id] || opt.label}
                    </option>
                  ))}
                </select>
              </label>

              {formError && (
                <p className="text-xs font-medium text-[#991B1B] dark:text-[#F87171]">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-4 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-sm font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formBusy}
                  className="px-5 py-2 rounded-xl bg-[#B53708] text-white text-sm font-medium hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] disabled:opacity-60 cursor-pointer"
                >
                  {formBusy
                    ? 'Saving...'
                    : modalMode === 'create'
                      ? 'Create Playlist'
                      : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
