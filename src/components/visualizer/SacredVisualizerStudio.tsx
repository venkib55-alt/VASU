import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Grid2x2,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Volume2,
  X,
} from 'lucide-react';
import { SOUND_OPTIONS, type SoundPreset } from '../../types';
import type { LanguageCode } from '../../i18n/translations';
import type { ExtendedUITranslations } from '../../i18n/extendedTranslations';
import { sacredSoundEngine } from '../../audio/sacredSoundEngine';
import {
  SACRED_PALETTE_LIST,
  SACRED_PATTERN_LIST,
  type SacredPaletteId,
  type SacredPatternId,
} from './types';
import { DynamicMandalaVisualizer } from './DynamicMandalaVisualizer';
import { SriYantraVisualizer } from './SriYantraVisualizer';
import { AnimatedOmVisualizer } from './AnimatedOmVisualizer';
import { ChakraLotusVisualizer } from './ChakraLotusVisualizer';
import { SacredKolamVisualizer } from './SacredKolamVisualizer';
import type { VisualizerMode } from '../SacredSoundVisualizer';

export interface SacredVisualizerStudioProps {
  preset: SoundPreset;
  isPlaying: boolean;
  awaitingGesture: boolean;
  bpm: number;
  language: LanguageCode;
  ext: ExtendedUITranslations;
  onSelectPreset: (preset: SoundPreset) => void;
  onTogglePlay: () => void;
  onSyncGlobalVisualizerMode?: (mode: VisualizerMode) => void;
}

const STUDIO_HEADING_BY_LANG: Partial<
  Record<LanguageCode, { title: string; subtitle: string }>
> = {
  en: {
    title: 'Sacred Geometry Audio Visualizer',
    subtitle:
      'Interactive Hindu Mandalas, Sri Chakra Yantra, Pranava Om, Sapta Chakra Lotus, and Pulli Kolam responding live to your devotional audio.',
  },
  hi: {
    title: 'पवित्र ज्यामिति नाद विज़ुअलाइज़र',
    subtitle:
      'जीवंत भक्ति संगीत के साथ स्पंदित होने वाले पद्म मण्डल, श्रीचक्र यन्त्र, प्रणव ॐ, सप्त चक्र पद्म और पुल्लि कोलम्।',
  },
  te: {
    title: 'పవిత్ర నాద జ్యామితి విజువలైజర్',
    subtitle:
      'భక్తి సంగీతానికి అనుగుణంగా కదిలే పద్మ మండలం, శ్రీచక్ర యంత్రం, ప్రణవ ఓం, సప్త చక్ర పద్మం మరియు పుల్లి కోలం.',
  },
  ta: {
    title: 'புனித நாத வடிவியல் காட்சிப்படுத்தி',
    subtitle:
      'பக்தி இசைக்கேற்ப ஒளிரும் பத்ம மண்டலம், ஸ்ரீசக்ர யந்திரம், பிரணவ ஓம், சப்த சக்ர தாமரை மற்றும் புள்ளி கோலம்.',
  },
  kn: {
    title: 'ಪವಿತ್ರ ನಾದ ಜ್ಯಾಮಿತಿ ವಿಜುವಲೈಸರ್',
    subtitle:
      'ಭಕ್ತಿ ಸಂಗೀತದೊಂದಿಗೆ ಜೀವಂತವಾಗಿ ಸ್ಪಂದಿಸುವ ಪದ್ಮ ಮಂಡಲ, ಶ್ರೀಚಕ್ರ ಯಂತ್ರ, ಪ್ರಣವ ಓಂ, ಸಪ್ತ ಚಕ್ರ ಪದ್ಮ ಮತ್ತು ಪುಲ್ಲಿ ಕೋಲಂ.',
  },
  ml: {
    title: 'പവിത്ര നാദ ജ്യാമിതി വിഷ്വലൈസർ',
    subtitle:
      'ഭക്തി സംഗീതത്തിനനുസരിച്ച് ചലിക്കുന്ന പത്മ മണ്ഡലം, ശ്രീചക്ര യന്ത്രം, പ്രണവ ഓം, സപ്ത ചക്ര പത്മം, പുള്ളി കോലം.',
  },
  mr: {
    title: 'पवित्र भूमिती नाद व्हिज्युअलायझर',
    subtitle:
      'भक्ती संगीतासोबत स्पंदित होणारे पद्म मंडळ, श्रीचक्र यंत्र, प्रणव ॐ, सप्त चक्र कमळ आणि पुल्ली कोलम.',
  },
  gu: {
    title: 'પવિત્ર નાદ ભૂમિતિ વિઝ્યુઅલાઇઝર',
    subtitle:
      'ભક્તિ સંગીત સાથે જીવંત સ્પંદન કરતાં પદ્મ મંડળ, શ્રીચક્ર યંત્ર, પ્રણવ ૐ, સપ્ત ચક્ર કમળ અને પુલ્લી કોલમ.',
  },
  bn: {
    title: 'পবিত্র নাদ জ্যামিতি ভিজ্যুয়ালাইজার',
    subtitle:
      'ভক্তিমূলক সঙ্গীতের সাথে স্পন্দিত পদ্ম মণ্ডল, শ্রীচক্র যন্ত্র, প্রণব ওঁ, সপ্ত চক্র পদ্ম ও পুল্লি কোলাম।',
  },
  pa: {
    title: 'ਪਵਿੱਤਰ ਨਾਦ ਜਿਓਮੈਟਰੀ ਵਿਜ਼ੂਅਲਾਈਜ਼ਰ',
    subtitle:
      'ਭਗਤੀ ਸੰਗੀਤ ਨਾਲ ਸਪੰਦਿਤ ਹੋਣ ਵਾਲੇ ਪਦਮ ਮੰਡਲ, ਸ਼੍ਰੀਚੱਕਰ ਯੰਤਰ, ਪ੍ਰਣਵ ਓਮ, ਸਪਤ ਚੱਕਰ ਕਮਲ ਅਤੇ ਪੁੱਲੀ ਕੋਲਮ।',
  },
  or: {
    title: 'ପବିତ୍ର ନାଦ ଜ୍ୟାମିତି ଭିଜୁଆଲାଇଜର୍',
    subtitle:
      'ଭକ୍ତି ସଙ୍ଗୀତ ସହିତ ସ୍ପନ୍ଦିତ ହେଉଥିବା ପଦ୍ମ ମଣ୍ଡଳ, ଶ୍ରୀଚକ୍ର ଯନ୍ତ୍ର, ପ୍ରଣବ ଓଁ, ସପ୍ତ ଚକ୍ର ପଦ୍ମ ଏବଂ ପୁଲ୍ଲି କୋଲମ୍।',
  },
  as: {
    title: 'পবিত্ৰ নাদ জ্যামিতি ভিজুৱেলাইজাৰ',
    subtitle:
      'ভক্তিমূলক সংগীতৰ সৈতে স্পন্দিত পদ্ম মণ্ডল, শ্ৰীচক্ৰ যন্ত্ৰ, প্ৰণৱ ওঁ, সপ্ত চক্ৰ পদ্ম আৰু পুল্লি কোলাম।',
  },
  sa: {
    title: 'नादब्रह्म पवित्र-ज्यामिति दर्शकः',
    subtitle:
      'भक्तिसङ्गीतेन सह स्पन्दमानानि पद्ममण्डल-श्रीचक्रयन्त्र-प्रणवॐकार-सप्तचक्रपद्म-पुल्लिकोलम् रूपाणि।',
  },
  ur: {
    title: 'مقدس ناد جیومیٹری ویژولائزر',
    subtitle:
      'بھکتی موسیقی کے ساتھ متحرک پدم منڈل، شری چکر ینتر، پرنو اوم، سپت چکر کمل اور پُلی کولم۔',
  },
};

const CENTER_GLYPHS = [
  { glyph: 'ॐ', label: 'Om' },
  { glyph: 'श्री', label: 'Shree' },
  { glyph: 'गं', label: 'Gam' },
  { glyph: 'हं', label: 'Ham' },
  { glyph: 'रां', label: 'Ram' },
];

export function SacredVisualizerStudio({
  preset,
  isPlaying,
  awaitingGesture,
  bpm,
  language,
  ext,
  onSelectPreset,
  onTogglePlay,
  onSyncGlobalVisualizerMode,
}: SacredVisualizerStudioProps) {
  const [viewMode, setViewMode] = useState<'stage' | 'gallery'>('stage');
  const [activePatternId, setActivePatternId] =
    useState<SacredPatternId>('padma-mandala');
  const [paletteId, setPaletteId] = useState<SacredPaletteId>('saffron-temple');
  const [sensitivity, setSensitivity] = useState(1.2);
  const [rotationSpeed, setRotationSpeed] = useState(1.0);
  const [symmetryOrder, setSymmetryOrder] = useState(16);
  const [sanctumDark, setSanctumDark] = useState(true);
  const [showGuideLines, setShowGuideLines] = useState(true);
  const [centerGlyph, setCenterGlyph] = useState('ॐ');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [interactionCount, setInteractionCount] = useState(0);
  const [liveBands, setLiveBands] = useState({ bass: 0, mid: 0, treble: 0 });
  const [vizSearchQuery, setVizSearchQuery] = useState('');

  const stageRef = useRef<HTMLDivElement | null>(null);
  const heading = STUDIO_HEADING_BY_LANG[language] ?? STUDIO_HEADING_BY_LANG.en!;

  const activePattern = useMemo(
    () =>
      SACRED_PATTERN_LIST.find((p) => p.id === activePatternId) ||
      SACRED_PATTERN_LIST[0],
    [activePatternId]
  );

  // Sync default symmetry when switching patterns + sync webpage background visualizer
  const handleSelectPattern = (id: SacredPatternId) => {
    setActivePatternId(id);
    const meta = SACRED_PATTERN_LIST.find((p) => p.id === id);
    if (meta) {
      setSymmetryOrder(meta.defaultSymmetry);
    }
    if (onSyncGlobalVisualizerMode) {
      const patternMap: Record<SacredPatternId, VisualizerMode> = {
        'padma-mandala': 'mandala',
        'sri-yantra': 'sriyantra',
        'nada-om': 'om-pranava',
        'chakra-lotus': 'chakra',
        'sacred-kolam': 'mandala',
      };
      onSyncGlobalVisualizerMode(patternMap[id] ?? 'mandala');
    }
  };

  // Sample audio levels at ~15fps for the subtle studio frequency meters
  useEffect(() => {
    const freqBins = new Uint8Array(128);
    const timeBins = new Uint8Array(256);
    let active = true;

    const timer = window.setInterval(() => {
      if (!active) return;
      const sample = sacredSoundEngine.sampleAudio(freqBins, timeBins);
      if (sample.active) {
        setLiveBands({
          bass: Math.min(1, sample.bass * sensitivity),
          mid: Math.min(1, sample.mid * sensitivity),
          treble: Math.min(1, sample.treble * sensitivity),
        });
      } else {
        setLiveBands((prev) =>
          prev.bass > 0.01 || prev.mid > 0.01 || prev.treble > 0.01
            ? { bass: 0, mid: 0, treble: 0 }
            : prev
        );
      }
    }, 68);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [sensitivity]);

  // Listen to browser fullscreen changes
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () =>
      document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleToggleFullscreen = async () => {
    if (!stageRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await stageRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked inside embedded sandboxes; fall back silently
    }
  };

  const handleResetDefaults = () => {
    setPaletteId('saffron-temple');
    setSensitivity(1.2);
    setRotationSpeed(1.0);
    setSymmetryOrder(activePattern.defaultSymmetry);
    setSanctumDark(true);
    setShowGuideLines(true);
    setCenterGlyph('ॐ');
  };

  const handleStudioPlayToggle = () => {
    if (preset === 'off') {
      onSelectPreset('om');
      return;
    }
    onTogglePlay();
  };

  const activeSoundLabel =
    ext.instrumentLabels[preset] ||
    SOUND_OPTIONS.find((opt) => opt.id === preset)?.label ||
    'Om';

  const playableInstruments = useMemo(
    () => SOUND_OPTIONS.filter((opt) => opt.id !== 'off'),
    []
  );

  const vizSearchResults = useMemo(() => {
    const q = vizSearchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      id: string;
      label: string;
      meta: string;
      action: () => void;
    }> = [];

    for (const pat of SACRED_PATTERN_LIST) {
      if (`${pat.title} ${pat.sanskrit} ${pat.tradition} ${pat.description}`.toLowerCase().includes(q)) {
        results.push({
          id: `pat-${pat.id}`,
          label: `${pat.title} (${pat.sanskrit})`,
          meta: 'Geometry Pattern',
          action: () => {
            handleSelectPattern(pat.id);
            setViewMode('stage');
            setVizSearchQuery('');
          },
        });
      }
    }

    for (const pal of SACRED_PALETTE_LIST) {
      if (`${pal.name} ${pal.id}`.toLowerCase().includes(q)) {
        results.push({
          id: `pal-${pal.id}`,
          label: `${pal.name} Palette`,
          meta: 'Sacred Color Theme',
          action: () => {
            setPaletteId(pal.id);
            setVizSearchQuery('');
          },
        });
      }
    }

    for (const inst of playableInstruments) {
      if (`${inst.label} ${inst.subtitle} ${inst.family}`.toLowerCase().includes(q)) {
        results.push({
          id: `inst-${inst.id}`,
          label: `${inst.label} — ${inst.subtitle}`,
          meta: 'Play Sacred Sound',
          action: () => {
            onSelectPreset(inst.id);
            setVizSearchQuery('');
          },
        });
      }
    }

    return results.slice(0, 8);
  }, [vizSearchQuery, playableInstruments]);

  const stageHeight = isFullscreen
    ? Math.max(540, typeof window !== 'undefined' ? window.innerHeight - 110 : 680)
    : 460;

  const supportsGlyph =
    activePatternId === 'padma-mandala' ||
    activePatternId === 'nada-om' ||
    activePatternId === 'sacred-kolam';

  const supportsSymmetry = activePatternId !== 'chakra-lotus';

  const renderPatternComponent = (
    patternId: SacredPatternId,
    height: number,
    options?: {
      customSymmetry?: number;
      showChakraSelector?: boolean;
      overridePalette?: SacredPaletteId;
    }
  ) => {
    const commonProps = {
      height,
      paletteId: options?.overridePalette ?? paletteId,
      sensitivity,
      rotationSpeed,
      symmetryOrder: options?.customSymmetry ?? symmetryOrder,
      interactive: true,
      showGuideLines,
      centerGlyph,
      sanctumDark,
      onInteract: () => setInteractionCount((c) => c + 1),
    };

    switch (patternId) {
      case 'padma-mandala':
        return <DynamicMandalaVisualizer {...commonProps} />;
      case 'sri-yantra':
        return <SriYantraVisualizer {...commonProps} />;
      case 'nada-om':
        return <AnimatedOmVisualizer {...commonProps} />;
      case 'chakra-lotus':
        return (
          <ChakraLotusVisualizer
            {...commonProps}
            showChakraSelector={options?.showChakraSelector ?? true}
          />
        );
      case 'sacred-kolam':
        return <SacredKolamVisualizer {...commonProps} />;
    }
  };

  return (
    <section
      aria-label={heading.title}
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6"
    >
      {/* Curatorial Header + View Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
            नाद ब्रह्म · Sacred Audio Geometry Library
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F4EFE6]">
            {heading.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            {heading.subtitle}
          </p>
        </div>

        {/* Mode Toggle: Interactive Stage vs Reusable Library Gallery */}
        <div
          role="tablist"
          aria-label="Visualizer view mode"
          className="inline-flex items-center p-1 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] self-start md:self-auto shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'stage'}
            onClick={() => setViewMode('stage')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'stage'
                ? 'bg-[#B53708] text-white dark:bg-[#C94414]'
                : 'text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Stage
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'gallery'}
            onClick={() => setViewMode('gallery')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'gallery'
                ? 'bg-[#B53708] text-white dark:bg-[#C94414]'
                : 'text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Grid2x2 className="w-3.5 h-3.5" />
            Component Library ({SACRED_PATTERN_LIST.length})
          </button>
        </div>
      </div>

      {/* Unified Visualizer Search Bar (Patterns, Palettes & 40+ Instruments/Mantras) */}
      <div className="relative max-w-2xl">
        <Search
          aria-hidden="true"
          className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        />
        <label htmlFor="visualizer-search-input" className="sr-only">
          Search sacred geometry patterns, palettes, mantras, or classical instruments
        </label>
        <input
          id="visualizer-search-input"
          type="search"
          value={vizSearchQuery}
          onChange={(e) => setVizSearchQuery(e.target.value)}
          placeholder="Search visualizers (Sri Yantra, Mandala, Om, Chakra, Kolam), palettes, or instruments (Veena, Bansuri, Tanpura, Gayatri)..."
          className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
        />
        {vizSearchQuery && (
          <button
            type="button"
            aria-label="Clear visualizer search"
            onClick={() => setVizSearchQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
        {vizSearchQuery.trim() && (
          <div className="mt-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] shadow-sm overflow-hidden">
            {vizSearchResults.length === 0 ? (
              <p className="px-4 py-3 text-xs text-[#78716C] dark:text-[#A8A095]">
                No visualizer pattern, palette, or sound matched “{vizSearchQuery}”.
              </p>
            ) : (
              vizSearchResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-[#FAF4E8] dark:hover:bg-[#231D16] transition-colors cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] truncate">
                    {item.label}
                  </span>
                  <span className="text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B] whitespace-nowrap shrink-0">
                    {item.meta} →
                  </span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Live Devotional Audio Transport & Real-Time Spectrum Bar */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] px-4 py-3.5 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleStudioPlayToggle}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer shrink-0 ${
              isPlaying && preset !== 'off'
                ? 'bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708]'
                : 'border border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
            }`}
          >
            {isPlaying && preset !== 'off' ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 translate-x-[1px]" />
            )}
            <span>
              {isPlaying && preset !== 'off'
                ? ext.paused
                : awaitingGesture
                  ? 'Tap to Begin Sound'
                  : 'Play Devotional Audio'}
            </span>
          </button>

          <label className="inline-flex items-center gap-2 text-xs text-[#57534E] dark:text-[#BDB5AA]">
            <Volume2 className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
            <span className="sr-only">Select devotional instrument</span>
            <select
              value={preset}
              onChange={(e) => onSelectPreset(e.target.value as SoundPreset)}
              className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] px-3 py-2 text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] cursor-pointer focus:outline-none focus:border-[#B53708]"
            >
              {playableInstruments.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {ext.instrumentLabels[opt.id] || opt.label}
                </option>
              ))}
              <option value="off">{ext.instrumentLabels.off || 'Silent'}</option>
            </select>
          </label>

          <span className="text-xs text-[#78716C] dark:text-[#A8A095]">
            {preset === 'off'
              ? 'Select an instrument above to drive live audio geometry'
              : `${activeSoundLabel}${bpm ? ` · ${bpm} BPM` : ''}`}
          </span>
        </div>

        {/* Live 3-Band Nada Response Meters */}
        <div className="flex items-center gap-4 text-[11px] font-medium text-[#78716C] dark:text-[#A8A095]">
          {[
            { label: 'Mandra (Bass)', val: liveBands.bass },
            { label: 'Madhya (Mid)', val: liveBands.mid },
            { label: 'Tara (Bell)', val: liveBands.treble },
          ].map((band) => (
            <div key={band.label} className="flex items-center gap-2">
              <span className="whitespace-nowrap">{band.label}</span>
              <div className="w-14 h-1.5 rounded-full bg-[#EFE9DD] dark:bg-[#2A241E] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#B53708] dark:bg-[#E06A3B] transition-[width] duration-75"
                  style={{ width: `${Math.round(band.val * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {viewMode === 'stage' ? (
        <div className="space-y-6">
          {/* Sacred Pattern Selector Strip */}
          <div
            role="tablist"
            aria-label="Choose sacred visualizer pattern"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
          >
            {SACRED_PATTERN_LIST.map((pattern) => {
              const selected = pattern.id === activePatternId;
              return (
                <button
                  key={pattern.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectPattern(pattern.id)}
                  className={`text-left px-3.5 py-3 rounded-xl border transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#B53708] dark:border-[#E06A3B] bg-[#B53708]/[0.06] dark:bg-[#E06A3B]/10'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] hover:border-[#C69338]'
                  }`}
                >
                  <p className="text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B] leading-none">
                    {pattern.sanskrit}
                  </p>
                  <p className="mt-1.5 font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                    {pattern.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#78716C] dark:text-[#A8A095] truncate">
                    {pattern.tradition}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Flagship Interactive Sanctum Canvas Stage */}
          <div
            ref={stageRef}
            className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-[#16110D] shadow-sm"
          >
            {/* Stage Top Header Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#1A1511] text-[#F4EFE6]">
              <div className="min-w-0">
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <h2 className="font-serif text-base sm:text-lg font-semibold text-[#F4EFE6]">
                    {activePattern.title}
                  </h2>
                  <span className="text-xs text-[#F5C451] font-medium">
                    {activePattern.sanskrit}
                  </span>
                </div>
                <p className="text-[11px] text-[#BDB5AA] truncate">
                  {activePattern.tradition}
                  {interactionCount > 0
                    ? ` · ${interactionCount} Nada ripple${interactionCount === 1 ? '' : 's'} offered`
                    : ' · Click or glide on the canvas to send Nada ripples'}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setSanctumDark((d) => !d)}
                  aria-label={
                    sanctumDark
                      ? 'Switch canvas to warm parchment daylight'
                      : 'Switch canvas to deep sanctum night'
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs text-[#F4EFE6] cursor-pointer transition-colors"
                >
                  {sanctumDark ? (
                    <Sun className="w-3.5 h-3.5 text-[#F5C451]" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-[#F5C451]" />
                  )}
                  <span className="hidden sm:inline">
                    {sanctumDark ? 'Parchment' : 'Sanctum'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleToggleFullscreen()}
                  aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs text-[#F4EFE6] cursor-pointer transition-colors"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">
                    {isFullscreen ? 'Exit' : 'Fullscreen'}
                  </span>
                </button>
              </div>
            </div>

            {/* Live Audio-Reactive Canvas */}
            {renderPatternComponent(activePatternId, stageHeight)}
          </div>

          {/* Geometry, Palette & Resonance Controls */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 sm:p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DDD0]/80 dark:border-[#2C2722] pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Sacred Pattern Controls
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowGuideLines((g) => !g)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                    showGuideLines
                      ? 'border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] bg-[#B53708]/[0.06]'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA]'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  Construction Guides
                </button>

                <button
                  type="button"
                  onClick={handleResetDefaults}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Sliders Column */}
              <div className="lg:col-span-6 space-y-4">
                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[#1C1917] dark:text-[#F4EFE6]">
                      Audio Sensitivity
                    </span>
                    <span className="text-[#78716C] dark:text-[#A8A095] tabular-nums">
                      {Math.round(sensitivity * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2.0}
                    step={0.05}
                    value={sensitivity}
                    onChange={(e) => setSensitivity(Number(e.target.value))}
                    className="w-full accent-[#B53708] cursor-pointer"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[#1C1917] dark:text-[#F4EFE6]">
                      Sacred Rotation Tempo
                    </span>
                    <span className="text-[#78716C] dark:text-[#A8A095] tabular-nums">
                      {rotationSpeed.toFixed(2)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={2.0}
                    step={0.05}
                    value={rotationSpeed}
                    onChange={(e) => setRotationSpeed(Number(e.target.value))}
                    className="w-full accent-[#B53708] cursor-pointer"
                  />
                </label>

                {supportsSymmetry && (
                  <label className="block space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-[#1C1917] dark:text-[#F4EFE6]">
                        {activePattern.symmetryLabel}
                      </span>
                      <span className="text-[#78716C] dark:text-[#A8A095] tabular-nums">
                        {symmetryOrder}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={activePattern.symmetryRange[0]}
                      max={activePattern.symmetryRange[1]}
                      step={activePattern.symmetryRange[2]}
                      value={symmetryOrder}
                      onChange={(e) => setSymmetryOrder(Number(e.target.value))}
                      className="w-full accent-[#B53708] cursor-pointer"
                    />
                  </label>
                )}
              </div>

              {/* Sacred Palette & Center Bija Column */}
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] mb-2">
                    Temple Pigment Palette
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SACRED_PALETTE_LIST.map((pal) => {
                      const active = pal.id === paletteId;
                      return (
                        <button
                          key={pal.id}
                          type="button"
                          onClick={() => setPaletteId(pal.id)}
                          className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#B53708] dark:border-[#E06A3B] bg-[#B53708]/[0.06] dark:bg-[#E06A3B]/10'
                              : 'border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#C69338]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                              {pal.name}
                            </p>
                            <p className="text-[10px] text-[#78716C] dark:text-[#A8A095] truncate">
                              {pal.sanskritName}
                            </p>
                          </div>
                          <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                            <span
                              className="w-3 h-3 rounded-full border border-black/15"
                              style={{ backgroundColor: pal.primary }}
                            />
                            <span
                              className="w-3 h-3 rounded-full border border-black/15"
                              style={{ backgroundColor: pal.secondary }}
                            />
                            <span
                              className="w-3 h-3 rounded-full border border-black/15"
                              style={{ backgroundColor: pal.gold }}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {supportsGlyph && (
                  <div>
                    <p className="text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] mb-2">
                      Center Bija Mantra Glyph
                    </p>
                    <div className="flex items-center flex-wrap gap-2">
                      {CENTER_GLYPHS.map((item) => {
                        const active = centerGlyph === item.glyph;
                        return (
                          <button
                            key={item.glyph}
                            type="button"
                            onClick={() => setCenterGlyph(item.glyph)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? 'border-[#B53708] bg-[#B53708] text-white dark:border-[#C94414] dark:bg-[#C94414]'
                                : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#C69338]'
                            }`}
                          >
                            <span className="font-serif text-sm mr-1.5">
                              {item.glyph}
                            </span>
                            <span className="opacity-80">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed border-t border-[#E4DDD0]/70 dark:border-[#2C2722] pt-4">
              {activePattern.description}
            </p>
          </div>
        </div>
      ) : (
        /* Reusable Component Library Live Gallery */
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#57534E] dark:text-[#BDB5AA]">
              All five modular visualizer components react live simultaneously to the active devotional instrument. Tap any canvas to send Nada ripples or open it on the full stage.
            </p>
            <button
              type="button"
              onClick={() => setSanctumDark((d) => !d)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] cursor-pointer"
            >
              {sanctumDark ? (
                <Sun className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              )}
              {sanctumDark ? 'Parchment Surface' : 'Sanctum Dark Surface'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SACRED_PATTERN_LIST.map((pattern, idx) => {
              const cardPalette =
                SACRED_PALETTE_LIST[idx % SACRED_PALETTE_LIST.length].id;
              return (
                <article
                  key={pattern.id}
                  className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] flex flex-col"
                >
                  <div className="border-b border-[#E4DDD0] dark:border-[#2C2722]">
                    {renderPatternComponent(pattern.id, 250, {
                      customSymmetry: pattern.defaultSymmetry,
                      showChakraSelector: pattern.id === 'chakra-lotus',
                      overridePalette: cardPalette,
                    })}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          {pattern.title}
                        </h2>
                        <span className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B] shrink-0">
                          {pattern.sanskrit}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                        {pattern.tradition}
                      </p>
                      <p className="mt-2.5 text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                        {pattern.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E4DDD0]/70 dark:border-[#2C2722]">
                      <span className="text-xs text-[#78716C] dark:text-[#A8A095]">
                        Interactive Audio Canvas
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          handleSelectPattern(pattern.id);
                          setPaletteId(cardPalette);
                          setViewMode('stage');
                        }}
                        className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                      >
                        Open in Stage →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
