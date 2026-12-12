import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import {
  Activity,
  Disc3,
  Flame,
  Layers,
  Sparkles,
  Sun,
  Triangle,
  Waves,
} from 'lucide-react';
import { sacredSoundEngine } from '../audio/sacredSoundEngine';
import { getRasaVisualProfile } from '../data/classicalMusicMeta';
import { SacredEmblemSvg } from '../data/sacredBackgroundIcons';
import type { LanguageCode } from '../i18n/translations';
import { getWellnessAndReaderCopy } from '../i18n/wellnessAndReaderTranslations';
import type { SoundPreset } from '../types';
import {
  buildOrganicLotusPetalPath,
  buildOrganicLotusVeinPath,
  smootherStep,
} from './visualizer/organicLotusGeometry';

export type VisualizerMode =
  | 'mandala'
  | 'namalu'
  | 'shiva-namam'
  | 'swastik'
  | 'vel'
  | 'trishul'
  | 'shankha'
  | 'om-pranava'
  | 'krishna-flute'
  | 'veena'
  | 'hamsa'
  | 'narasimha'
  | 'hanuman-gada'
  | 'lakshmi-lotus'
  | 'ayyappa-jyothi'
  | 'sriyantra'
  | 'nataraja'
  | 'chakra'
  | 'kodanda'
  | 'diya'
  | 'spectrum'
  | 'waveform';

export const VALID_VISUALIZER_MODES: ReadonlySet<VisualizerMode> = new Set<VisualizerMode>([
  'mandala',
  'namalu',
  'shiva-namam',
  'swastik',
  'vel',
  'trishul',
  'shankha',
  'om-pranava',
  'krishna-flute',
  'veena',
  'hamsa',
  'narasimha',
  'hanuman-gada',
  'lakshmi-lotus',
  'ayyappa-jyothi',
  'sriyantra',
  'nataraja',
  'chakra',
  'kodanda',
  'diya',
  'spectrum',
  'waveform',
]);

export const SOUND_TO_DEFAULT_VISUALIZER: Record<SoundPreset, VisualizerMode> = {
  off: 'mandala',
  om: 'om-pranava',
  'om-namah-shivaya': 'shiva-namam',
  'maha-mrityunjaya': 'trishul',
  'om-namo-venkatesaya': 'namalu',
  'gayatri-mantra': 'spectrum',
  'swamiye-sharanam-ayyappa': 'ayyappa-jyothi',
  'sri-ram-jaya-ram': 'kodanda',
  'sri-krishna-govind': 'krishna-flute',
  'om-gam-ganapataye': 'swastik',
  'om-namo-narayanaya': 'chakra',
  'om-namo-vasudevaya': 'shankha',
  'sri-anjaneyam': 'hanuman-gada',
  'om-narasimhaya': 'narasimha',
  'lakshmi-mantram': 'lakshmi-lotus',
  'durga-mantra': 'sriyantra',
  'om-saravana-bhava': 'vel',
  'saraswati-mantra': 'veena',
  'surya-mantra': 'spectrum',
  'shani-mantra': 'chakra',
  tanpura: 'mandala',
  'shruti-box': 'hamsa',
  bells: 'diya',
  shankha: 'shankha',
  damaru: 'trishul',
  bansuri: 'krishna-flute',
  venu: 'krishna-flute',
  shehnai: 'swastik',
  nadaswaram: 'vel',
  harmonium: 'diya',
  sundari: 'lakshmi-lotus',
  sitar: 'hamsa',
  veena: 'veena',
  'rudra-veena': 'shiva-namam',
  chitraveena: 'veena',
  surbahar: 'om-pranava',
  santoor: 'sriyantra',
  swarmandal: 'hamsa',
  violin: 'veena',
  sarod: 'chakra',
  esraj: 'mandala',
  mandolin: 'vel',
  tabla: 'mandala',
  mridangam: 'nataraja',
  pakhawaj: 'trishul',
  dholak: 'diya',
  khol: 'krishna-flute',
  thavil: 'vel',
  ghatam: 'narasimha',
  kanjira: 'chakra',
  morsing: 'waveform',
  manjira: 'lakshmi-lotus',
};

export function getDefaultVisualizerForSound(preset: SoundPreset): VisualizerMode {
  return SOUND_TO_DEFAULT_VISUALIZER[preset] ?? 'mandala';
}

type ExtraSymbolMode =
  | 'namalu'
  | 'shiva-namam'
  | 'swastik'
  | 'vel'
  | 'trishul'
  | 'shankha'
  | 'om-pranava'
  | 'krishna-flute'
  | 'veena'
  | 'hamsa'
  | 'narasimha'
  | 'hanuman-gada'
  | 'lakshmi-lotus'
  | 'ayyappa-jyothi'
  | 'kodanda';

const EXTRA_SYMBOL_LABELS: Record<ExtraSymbolMode, Partial<Record<LanguageCode, string>> & { en: string }> = {
  namalu: {
    en: 'Balaji Namalu',
    hi: 'बालाजी नामम्',
    te: 'బాలాజీ నామాలు',
    ta: 'பாலாஜி நாமம்',
    kn: 'ಬಾಲಾಜಿ ನಾಮ',
    ml: 'ബാലാജി നാമം',
    sa: 'ऊर्ध्वपुण्ड्रम्',
  },
  'shiva-namam': {
    en: 'Shiva Namam',
    hi: 'शिव त्रिपुण्ड्र',
    te: 'శివ నామం (విభూతి)',
    ta: 'சிவ திருநீறு',
    kn: 'ಶಿವ ತ್ರಿಪುಂಡ್ರ',
    ml: 'ശിവ ഭസ്മം',
    sa: 'त्रिपुण्ड्रम्',
  },
  swastik: {
    en: 'Swastik',
    hi: 'स्वस्तिक',
    te: 'స్వస్తిక్',
    ta: 'ஸ்வஸ்திக்',
    kn: 'ಸ್ವಸ್ತಿಕ್',
    ml: 'സ്വസ്തിക്',
    sa: 'स्वस्तिकम्',
  },
  vel: {
    en: 'Murugan Vel',
    hi: 'मुरुगन वेल',
    te: 'మురుగన్ వేల్',
    ta: 'முருகன் வேல்',
    kn: 'ಮುರುಗನ್ ವೇಲ್',
    ml: 'മുരുകൻ വേൽ',
    sa: 'शक्तिवेल्',
  },
  trishul: {
    en: 'Trishul & Damaru',
    hi: 'त्रिशूल डमरू',
    te: 'త్రిశూలం · డమరు',
    ta: 'திரிசூலம்',
    kn: 'ತ್ರಿಶೂಲ ಡಮರು',
    ml: 'ത്രിശൂലം',
    sa: 'त्रिशूलम्',
  },
  shankha: {
    en: 'Sacred Shankha',
    hi: 'पाञ्चजन्य शंख',
    te: 'పాంచజన్య శంఖం',
    ta: 'சங்கு நாதம்',
    kn: 'ಪವಿತ್ರ ಶಂಖ',
    ml: 'ശംഖ്',
    sa: 'शङ्खः',
  },
  'om-pranava': {
    en: 'Om Pranava',
    hi: 'ॐ प्रणव',
    te: 'ఓం ప్రణవం',
    ta: 'ஓம் பிரணவம்',
    kn: 'ಓಂ ಪ್ರಣವ',
    ml: 'ഓം പ്രണവം',
    sa: 'ॐ प्रणवः',
  },
  'krishna-flute': {
    en: 'Krishna Flute',
    hi: 'कृष्ण मुरली',
    te: 'కృష్ణ వేణువు',
    ta: 'கிருஷ்ண வேணு',
    kn: 'ಕೃಷ್ಣ ಕೊಳಲು',
    ml: 'കൃഷ്ണ വേണു',
    sa: 'मुरली',
  },
  veena: {
    en: 'Saraswati Veena',
    hi: 'सरस्वती वीणा',
    te: 'సరస్వతీ వీణ',
    ta: 'சரஸ்வதி வீணை',
    kn: 'ಸರಸ್ವತಿ ವೀಣೆ',
    ml: 'സരസ്വതി വീണ',
    sa: 'सरस्वती वीणा',
  },
  hamsa: {
    en: 'Sacred Hamsa',
    hi: 'पवित्र हंस',
    te: 'పవిత్ర హంస',
    ta: 'புனித அன்னம்',
    kn: 'ಪವಿತ್ರ ಹಂಸ',
    ml: 'പവിത്ര ഹംസം',
    sa: 'हंसः',
  },
  narasimha: {
    en: 'Narasimha Swamy',
    hi: 'नरसिंह स्वामी',
    te: 'నరసింహ స్వామి',
    ta: 'நரசிம்ம சுவாமி',
    kn: 'ನರಸಿಂಹ ಸ್ವಾಮಿ',
    ml: 'നരസിംഹ സ്വാമി',
    sa: 'श्रीनरसिंहः',
  },
  'hanuman-gada': {
    en: 'Hanuman Gada',
    hi: 'हनुमान गदा',
    te: 'హనుమాన్ గద',
    ta: 'அனுமன் கதை',
    kn: 'ಹನುಮಾನ್ ಗದೆ',
    ml: 'ഹനുമാൻ ഗദ',
    sa: 'वज्रगदा',
  },
  'lakshmi-lotus': {
    en: 'Lakshmi Padma',
    hi: 'लक्ष्मी पद्म',
    te: 'లక్ష్మీ పద్మం',
    ta: 'லட்சுமி தாமரை',
    kn: 'ಲಕ್ಷ್ಮೀ ಪದ್ಮ',
    ml: 'ലക്ഷ്മി പത്മം',
    sa: 'श्रीपद्मम्',
  },
  'ayyappa-jyothi': {
    en: 'Ayyappa Jyothi',
    hi: 'अय्यप्पा ज्योति',
    te: 'అయ్యప్ప జ్యోతి',
    ta: 'ஐயப்பன் ஜோதி',
    kn: 'ಅಯ್ಯಪ್ಪ ಜ್ಯೋತಿ',
    ml: 'അയ്യപ്പ ജ്യോതി',
    sa: 'मकरज्योतिः',
  },
  kodanda: {
    en: 'Rama Kodanda',
    hi: 'राम कोदण्ड',
    te: 'రామ కోదండం',
    ta: 'ராம கோதண்டம்',
    kn: 'ರಾಮ ಕೋದಂಡ',
    ml: 'രാമ കോദണ്ഡം',
    sa: 'कोदण्डम्',
  },
};

function getExtraSymbolLabel(mode: ExtraSymbolMode, language: LanguageCode): string {
  return EXTRA_SYMBOL_LABELS[mode][language] ?? EXTRA_SYMBOL_LABELS[mode].en;
}

interface SacredSoundVisualizerProps {
  preset: SoundPreset;
  isPlaying: boolean;
  awaitingGesture: boolean;
  bpm: number;
  volume: number;
  instrumentLabel: string;
  language?: LanguageCode;
  mode?: VisualizerMode;
  onChangeMode?: (mode: VisualizerMode) => void;
  bgVisualizerEnabled?: boolean;
  onToggleBgVisualizer?: () => void;
  variant?: 'card' | 'backdrop';
  /** Active Raga mood (rasa) from classicalMusicMeta used to tailor color palette & movement speed */
  rasa?: string;
  /** Live background visualizer intensity (15–100) */
  intensity?: number;
  /** Live ambient sacred particle density (0–100) */
  particleDensity?: number;
  /** Live color theme transition speed (0 = Static, 1–100 = Slow to Dynamic) */
  colorTransitionSpeed?: number;
  onTogglePlay: () => void;
}

interface ThemePalette {
  accent: string;
  accentSoft: string;
  secondary: string;
  gold: string;
  border: string;
  surface: string;
  textMuted: string;
  isDark: boolean;
  glow?: string;
}

interface BandHoverInfo {
  label: string;
  freqHz: number;
  levelPct: number;
}

const INSTRUMENT_GLYPHS: Record<SoundPreset, string> = {
  off: 'ॐ',
  om: 'ॐ',
  'om-namah-shivaya': 'शि',
  'maha-mrityunjaya': 'त्र्यं',
  'om-namo-venkatesaya': 'श्री',
  'gayatri-mantra': 'ॐ',
  'swamiye-sharanam-ayyappa': 'शं',
  'sri-ram-jaya-ram': 'रां',
  'sri-krishna-govind': 'कृ',
  'om-gam-ganapataye': 'गं',
  'om-namo-narayanaya': 'ना',
  'om-namo-vasudevaya': 'वा',
  'sri-anjaneyam': 'हं',
  'om-narasimhaya': 'नृ',
  'lakshmi-mantram': 'श्रीं',
  'durga-mantra': 'दुं',
  'om-saravana-bhava': 'शं',
  'saraswati-mantra': 'ऐं',
  'surya-mantra': 'ह्रीं',
  'shani-mantra': 'शं',
  tanpura: 'तं',
  'shruti-box': 'श्रु',
  bells: 'घं',
  shankha: 'शं',
  damaru: 'ड',
  bansuri: 'वं',
  venu: 'वे',
  shehnai: 'श',
  nadaswaram: 'ना',
  harmonium: 'सु',
  sundari: 'सुं',
  sitar: 'सि',
  veena: 'वी',
  'rudra-veena': 'रु',
  chitraveena: 'चि',
  surbahar: 'ब',
  santoor: 'सं',
  swarmandal: 'स्व',
  violin: 'वा',
  sarod: 'स',
  esraj: 'ए',
  mandolin: 'मं',
  tabla: 'ता',
  mridangam: 'मृ',
  pakhawaj: 'प',
  dholak: 'ढो',
  khol: 'खो',
  thavil: 'त',
  ghatam: 'घ',
  kanjira: 'कं',
  morsing: 'मो',
  manjira: 'मं',
};

const INSTRUMENT_PETAL_COUNTS: Record<SoundPreset, number> = {
  off: 12,
  om: 12,
  'om-namah-shivaya': 16,
  'maha-mrityunjaya': 24,
  'om-namo-venkatesaya': 16,
  'gayatri-mantra': 24,
  'swamiye-sharanam-ayyappa': 18,
  'sri-ram-jaya-ram': 16,
  'sri-krishna-govind': 16,
  'om-gam-ganapataye': 12,
  'om-namo-narayanaya': 16,
  'om-namo-vasudevaya': 12,
  'sri-anjaneyam': 16,
  'om-narasimhaya': 24,
  'lakshmi-mantram': 16,
  'durga-mantra': 18,
  'om-saravana-bhava': 12,
  'saraswati-mantra': 16,
  'surya-mantra': 24,
  'shani-mantra': 16,
  tanpura: 16,
  'shruti-box': 14,
  bells: 24,
  shankha: 14,
  damaru: 12,
  bansuri: 18,
  venu: 20,
  shehnai: 20,
  nadaswaram: 22,
  harmonium: 16,
  sundari: 20,
  sitar: 24,
  veena: 18,
  'rudra-veena': 14,
  chitraveena: 22,
  surbahar: 16,
  santoor: 28,
  swarmandal: 30,
  violin: 20,
  sarod: 18,
  esraj: 20,
  mandolin: 24,
  tabla: 16,
  mridangam: 16,
  pakhawaj: 14,
  dholak: 16,
  khol: 18,
  thavil: 14,
  ghatam: 18,
  kanjira: 20,
  morsing: 22,
  manjira: 26,
};

function readThemePalette(): ThemePalette {
  if (typeof window === 'undefined') {
    return {
      accent: '#b53708',
      accentSoft: 'rgba(181, 55, 8, 0.14)',
      secondary: '#d97706',
      gold: '#f59e0b',
      border: '#e4ddd0',
      surface: '#f9f6f0',
      textMuted: '#78716c',
      isDark: false,
    };
  }
  const root = document.documentElement;
  const isDark = root.classList.contains('dark');
  const styles = window.getComputedStyle(root);
  const accent = (
    styles.getPropertyValue(isDark ? '--theme-accent-dark' : '--theme-accent') ||
    (isDark ? '#e06a3b' : '#b53708')
  ).trim();
  const accentSoft = (
    styles.getPropertyValue(isDark ? '--theme-accent-soft-dark' : '--theme-accent-soft') ||
    (isDark ? 'rgba(224, 106, 59, 0.18)' : 'rgba(181, 55, 8, 0.12)')
  ).trim();
  const border = isDark
    ? '#2c2722'
    : (styles.getPropertyValue('--theme-border') || '#e4ddd0').trim();
  const surface = isDark
    ? '#141210'
    : (styles.getPropertyValue('--theme-page-bg') || '#f9f6f0').trim();
  const textMuted = isDark ? '#a8a095' : '#78716c';
  const secondary = isDark ? '#f59e0b' : '#b45309';
  const gold = isDark ? '#fbbf24' : '#d97706';

  return { accent, accentSoft, secondary, gold, border, surface, textMuted, isDark };
}

function formatFrequency(hz: number): string {
  if (hz >= 1000) {
    return `${(hz / 1000).toFixed(1)} kHz`;
  }
  return `${Math.round(hz)} Hz`;
}

export function SacredSoundVisualizer({
  preset,
  isPlaying,
  awaitingGesture,
  bpm,
  volume,
  instrumentLabel,
  language = 'en',
  mode: controlledMode,
  onChangeMode,
  bgVisualizerEnabled = true,
  onToggleBgVisualizer,
  variant = 'card',
  rasa,
  intensity = 58,
  particleDensity = 55,
  colorTransitionSpeed = 35,
  onTogglePlay,
}: SacredSoundVisualizerProps) {
  const isBackdrop = variant === 'backdrop';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const copy = getWellnessAndReaderCopy(language);

  const [internalMode, setInternalMode] = useState<VisualizerMode>('mandala');
  const mode = controlledMode ?? internalMode;
  const setMode = useCallback(
    (next: VisualizerMode) => {
      if (onChangeMode) {
        onChangeMode(next);
      } else {
        setInternalMode(next);
      }
    },
    [onChangeMode]
  );

  const [vivid, setVivid] = useState(true);
  const [width, setWidth] = useState(() =>
    isBackdrop && typeof window !== 'undefined' ? window.innerWidth : 720
  );
  const [viewportHeight, setViewportHeight] = useState(() =>
    isBackdrop && typeof window !== 'undefined' ? window.innerHeight : 222
  );
  const [themePalette, setThemePalette] = useState<ThemePalette>(() => readThemePalette());
  const [hoverInfo, setHoverInfo] = useState<BandHoverInfo | null>(null);
  const [energySnapshot, setEnergySnapshot] = useState({ bass: 0, mid: 0, treble: 0 });

  const rasaProfile = useMemo(() => getRasaVisualProfile(rasa), [rasa]);
  const palette = useMemo<ThemePalette>(() => {
    if (!rasaProfile) return themePalette;
    const tokens = themePalette.isDark ? rasaProfile.dark : rasaProfile.light;
    return {
      ...themePalette,
      accent: tokens.accent,
      accentSoft: tokens.accentSoft,
      secondary: tokens.secondary,
      gold: tokens.gold,
      glow: tokens.glow,
    };
  }, [rasaProfile, themePalette]);

  const speedMultiplier = rasaProfile?.speedMultiplier ?? 1;
  const amplitudeMultiplier = rasaProfile?.amplitudeMultiplier ?? 1;
  const energySmoothing = rasaProfile?.energySmoothing ?? 0.28;

  const latestPropsRef = useRef({
    preset,
    isPlaying,
    bpm,
    volume,
    vivid,
    mode,
    palette,
    speedMultiplier,
    amplitudeMultiplier,
    energySmoothing,
    intensity,
    particleDensity,
    colorTransitionSpeed,
  });

  useEffect(() => {
    latestPropsRef.current = {
      preset,
      isPlaying,
      bpm,
      volume,
      vivid,
      mode,
      palette,
      speedMultiplier,
      amplitudeMultiplier,
      energySmoothing,
      intensity,
      particleDensity,
      colorTransitionSpeed,
    };
  }, [
    preset,
    isPlaying,
    bpm,
    volume,
    vivid,
    mode,
    palette,
    speedMultiplier,
    amplitudeMultiplier,
    energySmoothing,
    intensity,
    particleDensity,
    colorTransitionSpeed,
  ]);

  // Observe active theme & dark mode changes so D3 SVG immediately re-themes
  useEffect(() => {
    const syncPalette = () => setThemePalette(readThemePalette());
    syncPalette();

    const observer = new MutationObserver(syncPalette);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  // Responsive sizing: full viewport for backdrop mode, ResizeObserver for card mode
  useEffect(() => {
    if (isBackdrop) {
      const updateViewport = () => {
        setWidth(Math.max(320, window.innerWidth));
        setViewportHeight(Math.max(320, window.innerHeight));
      };
      updateViewport();
      window.addEventListener('resize', updateViewport);
      return () => window.removeEventListener('resize', updateViewport);
    }

    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const update = () => {
      const next = Math.max(280, Math.floor(el.clientWidth));
      setWidth((prev) => (Math.abs(prev - next) > 2 ? next : prev));
    };
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isBackdrop]);

  const height = isBackdrop ? viewportHeight : width < 520 ? 196 : 222;

  // Dispatch interactive D3 expanding sacred ripple on pointer click
  const spawnRipple = useCallback(
    (clientX: number, clientY: number) => {
      const svgEl = svgRef.current;
      if (!svgEl) return;
      const rect = svgEl.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const root = d3.select(svgEl);
      let rippleLayer = root.select<SVGGElement>('g.viz-ripples');
      if (rippleLayer.empty()) {
        rippleLayer = root.append('g').attr('class', 'viz-ripples pointer-events-none');
      }

      const maxR = Math.min(width, height) * 0.44;
      rippleLayer
        .append('circle')
        .attr('cx', x)
        .attr('cy', y)
        .attr('r', 6)
        .attr('fill', 'none')
        .attr('stroke', latestPropsRef.current.palette.accent)
        .attr('stroke-width', 1.8)
        .attr('stroke-opacity', 0.85)
        .transition()
        .duration(850)
        .ease(d3.easeCubicOut)
        .attr('r', maxR)
        .attr('stroke-opacity', 0)
        .attr('stroke-width', 0.5)
        .remove();

      rippleLayer
        .append('circle')
        .attr('cx', x)
        .attr('cy', y)
        .attr('r', 3)
        .attr('fill', 'none')
        .attr('stroke', latestPropsRef.current.palette.gold)
        .attr('stroke-width', 1.2)
        .attr('stroke-opacity', 0.7)
        .transition()
        .delay(75)
        .duration(950)
        .ease(d3.easeCubicOut)
        .attr('r', maxR * 0.74)
        .attr('stroke-opacity', 0)
        .attr('stroke-width', 0.4)
        .remove();
    },
    [height, width]
  );

  // Main D3.js scene setup & real-time Web Audio animation loop across all 7 Sacred Hindu modes
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const cx = width / 2;
    const cy = height / 2;
    const minDim = Math.min(width, height);

    const defs = svg.append('defs');
    const idPrefix = isBackdrop ? 'sacred-bg-' : 'sacred-';
    const gId = (name: string) => `${idPrefix}${name}`;
    const gUrl = (name: string) => `url(#${idPrefix}${name})`;

    const radialGrad = defs
      .append('radialGradient')
      .attr('id', gId('mandala-glow'))
      .attr('cx', '50%')
      .attr('cy', '50%')
      .attr('r', '50%');
    radialGrad
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', palette.gold)
      .attr('stop-opacity', palette.isDark ? 0.36 : 0.24);
    radialGrad
      .append('stop')
      .attr('offset', '65%')
      .attr('stop-color', palette.accent)
      .attr('stop-opacity', palette.isDark ? 0.14 : 0.08);
    radialGrad
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', palette.accent)
      .attr('stop-opacity', 0);

    const flameGrad = defs
      .append('linearGradient')
      .attr('id', gId('diya-flame-grad'))
      .attr('x1', '0%')
      .attr('y1', '100%')
      .attr('x2', '0%')
      .attr('y2', '0%');
    flameGrad
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', palette.glow ? palette.accent : '#ea580c')
      .attr('stop-opacity', 0.95);
    flameGrad
      .append('stop')
      .attr('offset', '50%')
      .attr('stop-color', palette.glow ? palette.secondary : '#f59e0b')
      .attr('stop-opacity', 0.95);
    flameGrad
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', palette.glow ? palette.gold : '#fef08a')
      .attr('stop-opacity', 0.98);

    const brassGrad = defs
      .append('linearGradient')
      .attr('id', gId('brass-grad'))
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '100%')
      .attr('y2', '100%');
    brassGrad.append('stop').attr('offset', '0%').attr('stop-color', palette.gold);
    brassGrad.append('stop').attr('offset', '50%').attr('stop-color', palette.accent);
    brassGrad.append('stop').attr('offset', '100%').attr('stop-color', palette.secondary);

    const spectrumGrad = defs
      .append('linearGradient')
      .attr('id', gId('spectrum-grad'))
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    spectrumGrad.append('stop').attr('offset', '0%').attr('stop-color', palette.accent).attr('stop-opacity', 0.92);
    spectrumGrad.append('stop').attr('offset', '50%').attr('stop-color', palette.secondary).attr('stop-opacity', 0.72);
    spectrumGrad.append('stop').attr('offset', '100%').attr('stop-color', palette.accent).attr('stop-opacity', 0.92);

    const waveGrad = defs
      .append('linearGradient')
      .attr('id', gId('wave-grad'))
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '100%')
      .attr('y2', '0%');
    waveGrad.append('stop').attr('offset', '0%').attr('stop-color', palette.accent).attr('stop-opacity', 0.08);
    waveGrad.append('stop').attr('offset', '50%').attr('stop-color', palette.accent).attr('stop-opacity', palette.isDark ? 0.36 : 0.24);
    waveGrad.append('stop').attr('offset', '100%').attr('stop-color', palette.secondary).attr('stop-opacity', 0.08);

    const kumkumGrad = defs
      .append('linearGradient')
      .attr('id', gId('kumkum-grad'))
      .attr('x1', '0%')
      .attr('y1', '100%')
      .attr('x2', '0%')
      .attr('y2', '0%');
    kumkumGrad.append('stop').attr('offset', '0%').attr('stop-color', '#991b1b');
    kumkumGrad.append('stop').attr('offset', '55%').attr('stop-color', '#dc2626');
    kumkumGrad.append('stop').attr('offset', '100%').attr('stop-color', '#f97316');

    const vibhutiGrad = defs
      .append('linearGradient')
      .attr('id', gId('vibhuti-grad'))
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '100%')
      .attr('y2', '0%');
    vibhutiGrad
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', palette.isDark ? '#e7e5e4' : '#f5f2eb')
      .attr('stop-opacity', 0.86);
    vibhutiGrad
      .append('stop')
      .attr('offset', '50%')
      .attr('stop-color', '#ffffff')
      .attr('stop-opacity', 1);
    vibhutiGrad
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', palette.isDark ? '#e7e5e4' : '#f5f2eb')
      .attr('stop-opacity', 0.86);

    const peacockGrad = defs
      .append('linearGradient')
      .attr('id', gId('peacock-grad'))
      .attr('x1', '0%')
      .attr('y1', '100%')
      .attr('x2', '0%')
      .attr('y2', '0%');
    peacockGrad.append('stop').attr('offset', '0%').attr('stop-color', '#0f766e').attr('stop-opacity', 0.72);
    peacockGrad.append('stop').attr('offset', '65%').attr('stop-color', '#0284c7').attr('stop-opacity', 0.88);
    peacockGrad.append('stop').attr('offset', '100%').attr('stop-color', palette.gold).attr('stop-opacity', 0.95);

    // Silken multi-tier Lotus Petal gradients for organic bloom depth
    const lotusOuterGrad = defs
      .append('linearGradient')
      .attr('id', gId('lotus-outer-grad'))
      .attr('x1', '0%')
      .attr('y1', '100%')
      .attr('x2', '0%')
      .attr('y2', '0%');
    lotusOuterGrad
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', palette.gold)
      .attr('stop-opacity', palette.isDark ? 0.22 : 0.16);
    lotusOuterGrad
      .append('stop')
      .attr('offset', '55%')
      .attr('stop-color', palette.accent)
      .attr('stop-opacity', palette.isDark ? 0.42 : 0.28);
    lotusOuterGrad
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', palette.isDark ? '#f472b6' : '#ec4899')
      .attr('stop-opacity', palette.isDark ? 0.56 : 0.36);

    const lotusMidGrad = defs
      .append('linearGradient')
      .attr('id', gId('lotus-mid-grad'))
      .attr('x1', '0%')
      .attr('y1', '100%')
      .attr('x2', '0%')
      .attr('y2', '0%');
    lotusMidGrad
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', palette.gold)
      .attr('stop-opacity', palette.isDark ? 0.28 : 0.22);
    lotusMidGrad
      .append('stop')
      .attr('offset', '60%')
      .attr('stop-color', palette.secondary)
      .attr('stop-opacity', palette.isDark ? 0.48 : 0.34);
    lotusMidGrad
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#fde68a')
      .attr('stop-opacity', palette.isDark ? 0.62 : 0.46);

    const lotusAmbientGrad = defs
      .append('linearGradient')
      .attr('id', gId('lotus-ambient-grad'))
      .attr('x1', '0%')
      .attr('y1', '100%')
      .attr('x2', '0%')
      .attr('y2', '0%');
    lotusAmbientGrad
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', palette.gold)
      .attr('stop-opacity', palette.isDark ? 0.08 : 0.06);
    lotusAmbientGrad
      .append('stop')
      .attr('offset', '58%')
      .attr('stop-color', palette.accent)
      .attr('stop-opacity', palette.isDark ? 0.22 : 0.16);
    lotusAmbientGrad
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', palette.gold)
      .attr('stop-opacity', palette.isDark ? 0.32 : 0.24);

    const lotusInnerGrad = defs
      .append('linearGradient')
      .attr('id', gId('lotus-inner-grad'))
      .attr('x1', '0%')
      .attr('y1', '100%')
      .attr('x2', '0%')
      .attr('y2', '0%');
    lotusInnerGrad
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#fef08a')
      .attr('stop-opacity', palette.isDark ? 0.14 : 0.1);
    lotusInnerGrad
      .append('stop')
      .attr('offset', '52%')
      .attr('stop-color', palette.gold)
      .attr('stop-opacity', palette.isDark ? 0.28 : 0.2);
    lotusInnerGrad
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', palette.isDark ? '#fde68a' : palette.accent)
      .attr('stop-opacity', palette.isDark ? 0.42 : 0.28);

    if (isBackdrop && palette.glow) {
      const rasaAmbientGrad = defs
        .append('radialGradient')
        .attr('id', gId('rasa-ambient-wash'))
        .attr('cx', '50%')
        .attr('cy', '48%')
        .attr('r', '58%');
      rasaAmbientGrad
        .append('stop')
        .attr('offset', '0%')
        .attr('stop-color', palette.glow)
        .attr('stop-opacity', palette.isDark ? 0.55 : 0.45);
      rasaAmbientGrad
        .append('stop')
        .attr('offset', '55%')
        .attr('stop-color', palette.accent)
        .attr('stop-opacity', palette.isDark ? 0.14 : 0.08);
      rasaAmbientGrad
        .append('stop')
        .attr('offset', '100%')
        .attr('stop-color', palette.accent)
        .attr('stop-opacity', 0);

      svg
        .append('rect')
        .attr('class', 'viz-rasa-wash pointer-events-none')
        .attr('x', 0)
        .attr('y', 0)
        .attr('width', width)
        .attr('height', height)
        .attr('fill', gUrl('rasa-ambient-wash'));
    }

    // Organic 3-tier unfolding Botanical Lotus & 136.1 Hz Om harmonic wave rings woven behind full-page backdrop modes
    let ambientLotusRoot: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let ambientOmRings: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let ambientLotusOuterGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let ambientLotusMidGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let ambientLotusInnerGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let ambientLotusOuterPetals: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let ambientLotusOuterVeins: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let ambientLotusMidPetals: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let ambientLotusMidVeins: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let ambientLotusInnerPetals: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let ambientLotusInnerVeins: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let ambientLotusStamens: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let ambientLotusHalo: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;

    if (isBackdrop) {
      const ambientR = minDim * 0.47;
      const isLotusForeground = mode === 'lakshmi-lotus' || mode === 'mandala';
      const ambientBaseAlpha = isLotusForeground ? 0.42 : 0.78;
      ambientLotusRoot = svg
        .append('g')
        .attr('class', 'viz-ambient-lotus-bloom pointer-events-none')
        .attr('transform', `translate(${cx}, ${cy})`)
        .attr('opacity', ambientBaseAlpha);

      // 3 concentric Pranava Om standing-wave rings (A: 136.1 Hz, U: 272.2 Hz, M: 408.3 Hz)
      ambientOmRings = ambientLotusRoot
        .selectAll<SVGCircleElement, number>('circle.ambient-om-ring')
        .data([0, 1, 2])
        .join('circle')
        .attr('class', 'ambient-om-ring')
        .attr('r', (idx) => ambientR * (0.58 + idx * 0.22))
        .attr('fill', 'none')
        .attr('stroke', (idx) => (idx === 0 ? palette.gold : idx === 1 ? palette.accent : palette.secondary))
        .attr('stroke-width', (idx) => (idx === 0 ? 1.25 : 0.9))
        .attr('stroke-dasharray', (idx) => (idx === 1 ? '4 7' : idx === 2 ? '2 8' : 'none'))
        .attr('stroke-opacity', palette.isDark ? 0.24 : 0.16);

      ambientLotusHalo = ambientLotusRoot
        .append('circle')
        .attr('r', ambientR * 1.04)
        .attr('fill', gUrl('mandala-glow'))
        .attr('fill-opacity', 0.45);

      const initialUnfold = reducedMotion ? 0.92 : 0.22;

      // Tier 1: 12 Outer Calyx Petals + botanical midrib veins (synced to 136.1 Hz Om fundamental 'A')
      const initOuterPetalD = buildOrganicLotusPetalPath({
        innerR: ambientR * 0.19,
        outerR: ambientR * 1.05,
        maxHalfWidth: ambientR * 0.24,
        unfold: initialUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });
      const initOuterVeinD = buildOrganicLotusVeinPath({
        innerR: ambientR * 0.19,
        outerR: ambientR * 1.05,
        maxHalfWidth: ambientR * 0.24,
        unfold: initialUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });

      ambientLotusOuterGroup = ambientLotusRoot.append('g');
      ambientLotusOuterPetals = ambientLotusOuterGroup
        .selectAll<SVGPathElement, number>('path.ambient-lotus-outer')
        .data(d3.range(12))
        .join('path')
        .attr('class', 'ambient-lotus-outer')
        .attr('d', initOuterPetalD)
        .attr('transform', (idx) => `rotate(${((idx / 12) * 360).toFixed(2)})`)
        .attr('fill', gUrl('lotus-ambient-grad'))
        .attr('stroke', palette.gold)
        .attr('stroke-width', 0.95)
        .attr('stroke-opacity', palette.isDark ? 0.36 : 0.25);

      ambientLotusOuterVeins = ambientLotusOuterGroup
        .selectAll<SVGPathElement, number>('path.ambient-lotus-outer-vein')
        .data(d3.range(12))
        .join('path')
        .attr('class', 'ambient-lotus-outer-vein')
        .attr('d', initOuterVeinD)
        .attr('transform', (idx) => `rotate(${((idx / 12) * 360).toFixed(2)})`)
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 0.7)
        .attr('stroke-linecap', 'round')
        .attr('stroke-opacity', palette.isDark ? 0.26 : 0.18);

      // Tier 2: 12 Mid Silken Corolla Petals + veins (staggered 15°, synced to 272.2 Hz 2nd harmonic 'U')
      const initMidPetalD = buildOrganicLotusPetalPath({
        innerR: ambientR * 0.16,
        outerR: ambientR * 0.86,
        maxHalfWidth: ambientR * 0.21,
        unfold: initialUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });
      const initMidVeinD = buildOrganicLotusVeinPath({
        innerR: ambientR * 0.16,
        outerR: ambientR * 0.86,
        maxHalfWidth: ambientR * 0.21,
        unfold: initialUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });

      ambientLotusMidGroup = ambientLotusRoot.append('g');
      ambientLotusMidPetals = ambientLotusMidGroup
        .selectAll<SVGPathElement, number>('path.ambient-lotus-mid')
        .data(d3.range(12))
        .join('path')
        .attr('class', 'ambient-lotus-mid')
        .attr('d', initMidPetalD)
        .attr('transform', (idx) => `rotate(${((idx / 12) * 360 + 15).toFixed(2)})`)
        .attr('fill', gUrl('lotus-mid-grad'))
        .attr('fill-opacity', palette.isDark ? 0.34 : 0.22)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 0.9)
        .attr('stroke-opacity', palette.isDark ? 0.32 : 0.22);

      ambientLotusMidVeins = ambientLotusMidGroup
        .selectAll<SVGPathElement, number>('path.ambient-lotus-mid-vein')
        .data(d3.range(12))
        .join('path')
        .attr('class', 'ambient-lotus-mid-vein')
        .attr('d', initMidVeinD)
        .attr('transform', (idx) => `rotate(${((idx / 12) * 360 + 15).toFixed(2)})`)
        .attr('fill', 'none')
        .attr('stroke', '#fde68a')
        .attr('stroke-width', 0.65)
        .attr('stroke-linecap', 'round')
        .attr('stroke-opacity', palette.isDark ? 0.24 : 0.16);

      // Tier 3: 8 Inner Golden Heart Petals + veins (synced to 408.3 / 544.4 Hz 3rd/4th harmonics 'M')
      const initInnerPetalD = buildOrganicLotusPetalPath({
        innerR: ambientR * 0.12,
        outerR: ambientR * 0.64,
        maxHalfWidth: ambientR * 0.18,
        unfold: initialUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });
      const initInnerVeinD = buildOrganicLotusVeinPath({
        innerR: ambientR * 0.12,
        outerR: ambientR * 0.64,
        maxHalfWidth: ambientR * 0.18,
        unfold: initialUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });

      ambientLotusInnerGroup = ambientLotusRoot.append('g');
      ambientLotusInnerPetals = ambientLotusInnerGroup
        .selectAll<SVGPathElement, number>('path.ambient-lotus-inner')
        .data(d3.range(8))
        .join('path')
        .attr('class', 'ambient-lotus-inner')
        .attr('d', initInnerPetalD)
        .attr('transform', (idx) => `rotate(${((idx / 8) * 360 + 22.5).toFixed(2)})`)
        .attr('fill', gUrl('lotus-inner-grad'))
        .attr('stroke', '#fde68a')
        .attr('stroke-width', 0.85)
        .attr('stroke-opacity', palette.isDark ? 0.36 : 0.24);

      ambientLotusInnerVeins = ambientLotusInnerGroup
        .selectAll<SVGPathElement, number>('path.ambient-lotus-inner-vein')
        .data(d3.range(8))
        .join('path')
        .attr('class', 'ambient-lotus-inner-vein')
        .attr('d', initInnerVeinD)
        .attr('transform', (idx) => `rotate(${((idx / 8) * 360 + 22.5).toFixed(2)})`)
        .attr('fill', 'none')
        .attr('stroke', '#fef08a')
        .attr('stroke-width', 0.6)
        .attr('stroke-linecap', 'round')
        .attr('stroke-opacity', palette.isDark ? 0.26 : 0.18);

      // 24 Golden Stamen Anthers emerging delicately around the lotus core as inner petals part
      ambientLotusStamens = ambientLotusRoot
        .selectAll<SVGCircleElement, number>('circle.ambient-lotus-stamen')
        .data(d3.range(24))
        .join('circle')
        .attr('class', 'ambient-lotus-stamen')
        .attr('cx', (idx) => Math.cos((idx / 24) * Math.PI * 2) * (ambientR * 0.18))
        .attr('cy', (idx) => Math.sin((idx / 24) * Math.PI * 2) * (ambientR * 0.18))
        .attr('r', 1.8)
        .attr('fill', '#fef08a')
        .attr('fill-opacity', palette.isDark ? 0.42 : 0.28);
    }

    const stage = svg.append('g').attr('class', 'viz-stage');

    // Ambient sacred luminous particles layer for full-page backdrop mode (live-controlled by particleDensity)
    const MAX_AMBIENT_PARTICLES = 72;
    interface AmbientParticleSeed {
      idx: number;
      baseX: number;
      baseY: number;
      radius: number;
      driftX: number;
      driftY: number;
      speed: number;
      phaseOffset: number;
      color: string;
    }
    const ambientParticleSeeds: AmbientParticleSeed[] = isBackdrop
      ? Array.from({ length: MAX_AMBIENT_PARTICLES }, (_, i) => {
          const golden = (i * 0.61803398875) % 1;
          const fracY = ((i * 0.38196601125 + 0.17) % 1);
          const color =
            i % 3 === 0 ? palette.gold : i % 3 === 1 ? palette.accent : palette.secondary;
          return {
            idx: i,
            baseX: golden * width,
            baseY: fracY * height,
            radius: 1.7 + (i % 5) * 0.65,
            driftX: 18 + (i % 7) * 9,
            driftY: 16 + (i % 5) * 8,
            speed: 0.35 + (i % 6) * 0.12,
            phaseOffset: i * 1.13,
            color,
          };
        })
      : [];

    const ambientParticlesSel = isBackdrop
      ? svg
          .append('g')
          .attr('class', 'viz-ambient-particles pointer-events-none')
          .selectAll<SVGCircleElement, AmbientParticleSeed>('circle')
          .data(ambientParticleSeeds)
          .enter()
          .append('circle')
          .attr('cx', (d) => d.baseX)
          .attr('cy', (d) => d.baseY)
          .attr('r', (d) => d.radius)
          .attr('fill', (d) => d.color)
          .attr('fill-opacity', 0)
      : null;

    svg.append('g').attr('class', 'viz-ripples pointer-events-none');

    const freqBuf = new Uint8Array(new ArrayBuffer(128));
    const timeBuf = new Uint8Array(new ArrayBuffer(256));

    const barCount = width < 520 ? 32 : 48;
    const petalCount = INSTRUMENT_PETAL_COUNTS[preset] || 16;
    const sideRibbonPts = 42;
    const baseRadius = minDim * 0.26;
    const maxRadius = minDim * 0.45;

    const radialLineGen = d3
      .lineRadial<number>()
      .angle((_, i) => (i / petalCount) * Math.PI * 2)
      .radius((d) => d)
      .curve(d3.curveCatmullRomClosed);

    // --- 1. PADMA MANDALA ---
    let mandalaGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let outerPetalPath: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let innerPetalPath: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let spokeLines: d3.Selection<SVGLineElement, number, SVGGElement, unknown> | null = null;
    let petalDots: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let centerAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let centerRing: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let centerGlyph: d3.Selection<SVGTextElement, unknown, null, undefined> | null = null;
    let sideWaveTop: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let sideWaveBottom: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;

    // --- 2. SRI YANTRA (Sacred Hindu Geometry) ---
    let yantraOuterLotus: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let yantraInnerLotus: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let yantraShivaTris: d3.Selection<SVGPolygonElement, number, SVGGElement, unknown> | null = null;
    let yantraShaktiTris: d3.Selection<SVGPolygonElement, number, SVGGElement, unknown> | null = null;
    let yantraBindu: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let yantraAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;

    // --- 3. NATARAJA AGNI RING (Cosmic Shiva Flame & Trishul/Damaru) ---
    let natarajaRing: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let natarajaFlames: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let natarajaEmbers: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let natarajaCoreGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let natarajaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;

    // --- 4. SUDARSHANA CHAKRA (Vishnu Spinning Discus) ---
    let chakraOuterDisc: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let chakraInnerStar: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let chakraRays: d3.Selection<SVGLineElement, number, SVGGElement, unknown> | null = null;
    let chakraAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let chakraCore: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;

    // --- 5. DIYA AARTI FLAME (Sacred Temple Deepam & Incense) ---
    let diyaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let diyaFlameOuter: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let diyaFlameInner: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let diyaIncenseLeft: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let diyaIncenseRight: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let diyaSparks: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let diyaRings: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;

    // --- 6. SURYA NADA SPECTRUM ---
    let spectrumTopBars: d3.Selection<SVGRectElement, number, SVGGElement, unknown> | null = null;
    let spectrumMirrorBars: d3.Selection<SVGRectElement, number, SVGGElement, unknown> | null = null;
    let spectrumCaps: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let xBandScale: d3.ScaleBand<number> | null = null;
    let yBarScale: d3.ScaleLinear<number, number> | null = null;

    // --- 7. PRANA WAVEFORM ---
    let waveAreaPrimary: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let waveStrokePrimary: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let waveStrokeHarmonic: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let waveNodes: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let xWaveScale: d3.ScaleLinear<number, number> | null = null;

    // --- 8. BALAJI NAMALU (Tirumala Thiruman, Srichurnam, Shankha & Chakra) ---
    let namaluAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let namaluRays: d3.Selection<SVGLineElement, number, SVGGElement, unknown> | null = null;
    let namaluCoreGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let namaluSrichurnam: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let namaluShankhaGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let namaluChakraGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;

    // --- 9. SHIVA NAMAM (Tripundra Vibhuti, Kumkum Bindu & Chandrakala) ---
    let shivaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let shivaRings: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let shivaStripes: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let shivaBinduOuter: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let shivaBinduCore: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let shivaCrescentGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let shivaRays: d3.Selection<SVGLineElement, number, SVGGElement, unknown> | null = null;

    // --- 10. SWASTIK (Vedic Clockwise Swastika, 4 Bindus & Lotus Aura) ---
    let swastikAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let swastikLotusRing: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let swastikRays: d3.Selection<SVGLineElement, number, SVGGElement, unknown> | null = null;
    let swastikBodyGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let swastikBindus: d3.Selection<SVGCircleElement, [number, number], SVGGElement, unknown> | null = null;

    // --- 11. MURUGAN VEL (Shakti Vel & Peacock-Plume Halo) ---
    let velAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let velPlumes: d3.Selection<SVGLineElement, number, SVGGElement, unknown> | null = null;
    let velPlumeEyes: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let velBodyGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let velBindu: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;

    // --- 12. TRISHUL & DAMARU (Shiva Trident & Cosmic Drum Resonance) ---
    let trishulAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let trishulBodyGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let trishulSoundArcs: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let trishulBeadLeft: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let trishulBeadRight: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;

    // --- 13. SACRED SHANKHA (Dakshinavarti Conch & Nada Waves) ---
    let shankhaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let shankhaWaves: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let shankhaRays: d3.Selection<SVGLineElement, number, SVGGElement, unknown> | null = null;
    let shankhaShellGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;

    // --- 14. RAMA KODANDA (Sacred Bow, Vibrating String & Solar Arrow) ---
    let kodandaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let kodandaString: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let kodandaArrowGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let kodandaTargetRings: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;

    // --- 15. OM PRANAVA (Illuminated ॐ, Counter-Rotating Vedic Rings & Dots) ---
    let omAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let omOuterRing: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let omInnerRing: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let omStarDots: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let omGlyphText: d3.Selection<SVGTextElement, unknown, null, undefined> | null = null;

    // --- 16. KRISHNA FLUTE (Murali Bansuri, Mor Pankh Peacock Feather & Melodic Swaras) ---
    let fluteAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let fluteBodyGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let fluteFeatherGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let fluteHoles: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let fluteNadaWaveA: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let fluteNadaWaveB: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;
    let fluteSparks: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;

    // --- 17. SARASWATI VEENA (Twin Tumbas, Yali Scroll & Live Vibrating Strings) ---
    let veenaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let veenaBodyGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let veenaStrings: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let veenaResonanceRings: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;

    // --- 18. SACRED HAMSA (Celestial Swan, Fluttering Wings & Lotus Water Ripples) ---
    let hamsaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let hamsaWaterRipples: d3.Selection<SVGEllipseElement, number, SVGGElement, unknown> | null = null;
    let hamsaBodyGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let hamsaWingGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let hamsaFeatherPlumes: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;

    // --- 19. NARASIMHA SWAMY (Radiant Solar Lion Mane, Urdhva Pundra & Protective Aura) ---
    let narasimhaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let narasimhaManeRays: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let narasimhaHaloRing: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let narasimhaFaceGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let narasimhaEyes: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;

    // --- 20. HANUMAN GADA (Vajra Mace, Sindoor Aura & Protective Energy Rings) ---
    let gadaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let gadaRings: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let gadaRays: d3.Selection<SVGLineElement, number, SVGGElement, unknown> | null = null;
    let gadaBodyGroup: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;

    // --- 21. LAKSHMI PADMA (3-Tier Silken Unfolding Lotus & Shimmering Golden Bindus) ---
    let lakshmiAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let lakshmiOuterPetals: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let lakshmiOuterPetalPaths: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let lakshmiOuterVeins: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let lakshmiMidPetals: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let lakshmiMidPetalPaths: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let lakshmiMidVeins: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let lakshmiInnerPetals: d3.Selection<SVGGElement, unknown, null, undefined> | null = null;
    let lakshmiInnerPetalPaths: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let lakshmiInnerVeins: d3.Selection<SVGPathElement, number, SVGGElement, unknown> | null = null;
    let lakshmiStamenRing: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let lakshmiCoins: d3.Selection<SVGCircleElement, number, SVGGElement, unknown> | null = null;
    let lakshmiGlyph: d3.Selection<SVGTextElement, unknown, null, undefined> | null = null;

    // --- 22. AYYAPPA JYOTHI (18 Golden Steps & Radiant Makara Jyothi Flame) ---
    let ayyappaAura: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let ayyappaSteps: d3.Selection<SVGRectElement, number, SVGGElement, unknown> | null = null;
    let ayyappaStarRays: d3.Selection<SVGLineElement, number, SVGGElement, unknown> | null = null;
    let ayyappaJyothiCore: d3.Selection<SVGCircleElement, unknown, null, undefined> | null = null;
    let ayyappaFlame: d3.Selection<SVGPathElement, unknown, null, undefined> | null = null;

    if (mode === 'mandala') {
      if (width >= 480) {
        const ribbonGroup = stage.append('g').attr('class', 'viz-side-ribbon');
        sideWaveTop = ribbonGroup
          .append('path')
          .attr('fill', 'none')
          .attr('stroke', palette.accent)
          .attr('stroke-width', 1.2)
          .attr('stroke-opacity', palette.isDark ? 0.34 : 0.25);
        sideWaveBottom = ribbonGroup
          .append('path')
          .attr('fill', 'none')
          .attr('stroke', palette.secondary)
          .attr('stroke-width', 1)
          .attr('stroke-opacity', palette.isDark ? 0.25 : 0.18);
      }

      mandalaGroup = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      centerAura = mandalaGroup.append('circle').attr('r', maxRadius * 1.05).attr('fill', gUrl('mandala-glow'));

      const guideRadii = [baseRadius * 0.72, baseRadius, maxRadius * 0.84, maxRadius];
      mandalaGroup
        .selectAll('circle.guide-ring')
        .data(guideRadii)
        .join('circle')
        .attr('class', 'guide-ring')
        .attr('r', (d) => d)
        .attr('fill', 'none')
        .attr('stroke', palette.border)
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', (_, i) => (i % 2 === 1 ? '2 4' : 'none'))
        .attr('opacity', palette.isDark ? 0.75 : 0.9);

      const indices = d3.range(petalCount);
      spokeLines = mandalaGroup
        .selectAll<SVGLineElement, number>('line.harmonic-spoke')
        .data(indices)
        .join('line')
        .attr('class', 'harmonic-spoke')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.5)
        .attr('stroke-linecap', 'round')
        .attr('stroke-opacity', 0.45);

      outerPetalPath = mandalaGroup
        .append('path')
        .attr('fill', palette.accentSoft)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.8)
        .attr('stroke-linejoin', 'round');

      innerPetalPath = mandalaGroup
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', palette.secondary)
        .attr('stroke-width', 1.25)
        .attr('stroke-opacity', 0.75);

      petalDots = mandalaGroup
        .selectAll<SVGCircleElement, number>('circle.petal-node')
        .data(indices)
        .join('circle')
        .attr('class', 'petal-node cursor-pointer')
        .attr('r', 3.5)
        .attr('fill', palette.accent)
        .attr('fill-opacity', 0.85)
        .on('mouseenter', function (_event, idx) {
          d3.select(this).transition().duration(140).attr('r', 6);
          const bin = Math.min(72, Math.floor((idx / petalCount) * 64) + 1);
          setHoverInfo({
            label: `Padma ${idx + 1}`,
            freqHz: (bin * 44100) / 256,
            levelPct: Math.round(((freqBuf[bin] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', function () {
          d3.select(this).transition().duration(180).attr('r', 3.5);
          setHoverInfo(null);
        });

      centerRing = mandalaGroup
        .append('circle')
        .attr('r', baseRadius * 0.56)
        .attr('fill', palette.surface)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.5);

      centerGlyph = mandalaGroup
        .append('text')
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .attr('fill', palette.accent)
        .attr('font-family', '"Noto Serif Devanagari", "Cormorant Garamond", Georgia, serif')
        .attr('font-size', Math.max(18, Math.round(minDim * 0.11)))
        .attr('font-weight', 600)
        .text(INSTRUMENT_GLYPHS[preset] || 'ॐ');
    } else if (mode === 'sriyantra') {
      // SRI YANTRA: Bhupura temple gates, 16-petal Shodashadala, 8-petal Ashtadala, 4 Shiva & 5 Shakti triangles, Bindu
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.44;

      yantraAura = g.append('circle').attr('r', R * 1.15).attr('fill', gUrl('mandala-glow'));

      // Bhupura (sacred outer square earth sanctuary with 4 cardinal T-gates)
      const sq = R * 0.96;
      const gateW = R * 0.24;
      const gateD = R * 0.08;
      const bhupuraPath = `
        M ${-sq} ${-sq} L ${-gateW} ${-sq} L ${-gateW} ${-sq - gateD} L ${gateW} ${-sq - gateD} L ${gateW} ${-sq} L ${sq} ${-sq}
        L ${sq} ${-gateW} L ${sq + gateD} ${-gateW} L ${sq + gateD} ${gateW} L ${sq} ${gateW} L ${sq} ${sq}
        L ${gateW} ${sq} L ${gateW} ${sq + gateD} L ${-gateW} ${sq + gateD} L ${-gateW} ${sq} L ${-sq} ${sq}
        L ${-sq} ${gateW} L ${-sq - gateD} ${gateW} L ${-sq - gateD} ${-gateW} L ${-sq} ${-gateW} Z
      `;
      g.append('path')
        .attr('d', bhupuraPath)
        .attr('fill', 'none')
        .attr('stroke', palette.border)
        .attr('stroke-width', 1.4)
        .attr('opacity', 0.9);

      // 16-petal Shodashadala Lotus ring
      yantraOuterLotus = g.append('g');
      for (let i = 0; i < 16; i += 1) {
        const deg = (i / 16) * 360;
        const rIn = R * 0.66;
        const rOut = R * 0.84;
        yantraOuterLotus
          .append('path')
          .attr(
            'd',
            `M 0 ${-rIn} Q ${R * 0.11} ${-(rIn + rOut) / 2} 0 ${-rOut} Q ${-R * 0.11} ${-(rIn + rOut) / 2} 0 ${-rIn}`
          )
          .attr('transform', `rotate(${deg})`)
          .attr('fill', palette.accentSoft)
          .attr('stroke', palette.accent)
          .attr('stroke-width', 1.1)
          .attr('stroke-opacity', 0.72);
      }

      // 8-petal Ashtadala Lotus ring
      yantraInnerLotus = g.append('g');
      for (let i = 0; i < 8; i += 1) {
        const deg = (i / 8) * 360;
        const rIn = R * 0.5;
        const rOut = R * 0.66;
        yantraInnerLotus
          .append('path')
          .attr(
            'd',
            `M 0 ${-rIn} Q ${R * 0.14} ${-(rIn + rOut) / 2} 0 ${-rOut} Q ${-R * 0.14} ${-(rIn + rOut) / 2} 0 ${-rIn}`
          )
          .attr('transform', `rotate(${deg})`)
          .attr('fill', 'none')
          .attr('stroke', palette.gold)
          .attr('stroke-width', 1.25)
          .attr('stroke-opacity', 0.82);
      }

      // Circle enclosing Navayoni triangles
      g.append('circle')
        .attr('r', R * 0.51)
        .attr('fill', palette.surface)
        .attr('fill-opacity', 0.55)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.2);

      // 4 Upward Shiva Triangles
      const shivaScales = [0.47, 0.38, 0.28, 0.18];
      yantraShivaTris = g
        .selectAll<SVGPolygonElement, number>('polygon.shiva-tri')
        .data(shivaScales)
        .join('polygon')
        .attr('class', 'shiva-tri')
        .attr('fill', palette.accentSoft)
        .attr('fill-opacity', 0.35)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.35)
        .attr('points', (s) => {
          const r = R * s;
          return `0,${-r} ${r * 0.88},${r * 0.54} ${-r * 0.88},${r * 0.54}`;
        });

      // 5 Downward Shakti Triangles
      const shaktiScales = [0.48, 0.4, 0.31, 0.22, 0.13];
      yantraShaktiTris = g
        .selectAll<SVGPolygonElement, number>('polygon.shakti-tri')
        .data(shaktiScales)
        .join('polygon')
        .attr('class', 'shakti-tri')
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.35)
        .attr('points', (s) => {
          const r = R * s;
          return `0,${r} ${r * 0.88},${-r * 0.54} ${-r * 0.88},${-r * 0.54}`;
        });

      // Central Sacred Bindu
      yantraBindu = g
        .append('circle')
        .attr('r', 5)
        .attr('fill', palette.accent)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.8);
    } else if (mode === 'nataraja') {
      // NATARAJA PRABHAMANDALA AGNI RING (24 Cosmic Fire Flames + Central Shiva Trishul / Damaru / Om)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.39;

      natarajaAura = g.append('circle').attr('r', R * 1.25).attr('fill', gUrl('mandala-glow'));

      // Double cosmic bronze ring
      g.append('circle').attr('r', R * 0.94).attr('fill', 'none').attr('stroke', palette.gold).attr('stroke-width', 2.2).attr('opacity', 0.85);
      g.append('circle').attr('r', R * 0.84).attr('fill', 'none').attr('stroke', palette.accent).attr('stroke-width', 1.2).attr('stroke-dasharray', '4 3').attr('opacity', 0.65);

      natarajaRing = g.append('g');
      const flameIndices = d3.range(24);
      natarajaFlames = natarajaRing
        .selectAll<SVGPathElement, number>('path.agni-flame')
        .data(flameIndices)
        .join('path')
        .attr('class', 'agni-flame cursor-pointer')
        .attr('fill', gUrl('diya-flame-grad'))
        .attr('stroke', palette.accent)
        .attr('stroke-width', 0.7)
        .on('mouseenter', function (_e, idx) {
          const bin = Math.min(72, idx * 3 + 1);
          setHoverInfo({
            label: `Agni Tongue ${idx + 1}`,
            freqHz: (bin * 44100) / 256,
            levelPct: Math.round(((freqBuf[bin] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      natarajaEmbers = natarajaRing
        .selectAll<SVGCircleElement, number>('circle.agni-ember')
        .data(d3.range(16))
        .join('circle')
        .attr('class', 'agni-ember pointer-events-none')
        .attr('r', 2)
        .attr('fill', palette.gold);

      // Central Sacred Shiva Trishul + Damaru + Om
      natarajaCoreGroup = g.append('g');
      natarajaCoreGroup
        .append('circle')
        .attr('r', R * 0.56)
        .attr('fill', palette.surface)
        .attr('fill-opacity', 0.88)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.4);

      // Stylized Shiva Trishul silhouette behind Om
      const tr = R * 0.44;
      natarajaCoreGroup
        .append('path')
        .attr(
          'd',
          `M 0 ${-tr} L 0 ${tr} M ${-tr * 0.52} ${-tr * 0.72} C ${-tr * 0.52} ${-tr * 0.05} 0 ${-tr * 0.05} 0 ${-tr * 0.05} C 0 ${-tr * 0.05} ${tr * 0.52} ${-tr * 0.05} ${tr * 0.52} ${-tr * 0.72} M ${-tr * 0.25} ${tr * 0.16} L ${tr * 0.25} ${tr * 0.36} L ${-tr * 0.25} ${tr * 0.36} L ${tr * 0.25} ${tr * 0.16} Z`
        )
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.8)
        .attr('stroke-linecap', 'round')
        .attr('stroke-linejoin', 'round')
        .attr('opacity', 0.45);

      natarajaCoreGroup
        .append('text')
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .attr('fill', palette.accent)
        .attr('font-family', '"Noto Serif Devanagari", Georgia, serif')
        .attr('font-size', Math.max(22, Math.round(minDim * 0.13)))
        .attr('font-weight', 700)
        .text('ॐ');
    } else if (mode === 'chakra') {
      // SUDARSHANA CHAKRA (16 Serrated Solar Blades + Counter-Rotating Star + Audio Rays)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.41;

      chakraAura = g.append('circle').attr('r', R * 1.18).attr('fill', gUrl('mandala-glow'));

      // Audio-reactive solar rays radiating behind Sudarshana Chakra
      chakraRays = g
        .selectAll<SVGLineElement, number>('line.chakra-ray')
        .data(d3.range(32))
        .join('line')
        .attr('class', 'chakra-ray')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.3)
        .attr('stroke-linecap', 'round');

      // Spinning 16-Blade Sudarshana Discus
      chakraOuterDisc = g.append('g');
      const blades = 16;
      const discPoints: string[] = [];
      for (let i = 0; i < blades; i += 1) {
        const a0 = (i / blades) * Math.PI * 2;
        const aTip = ((i + 0.55) / blades) * Math.PI * 2;
        const aMid = ((i + 0.85) / blades) * Math.PI * 2;
        const rBase = R * 0.72;
        const rTip = R * 0.96;
        discPoints.push(`${Math.cos(a0) * rBase},${Math.sin(a0) * rBase}`);
        discPoints.push(`${Math.cos(aTip) * rTip},${Math.sin(aTip) * rTip}`);
        discPoints.push(`${Math.cos(aMid) * rBase},${Math.sin(aMid) * rBase}`);
      }
      chakraOuterDisc
        .append('polygon')
        .attr('points', discPoints.join(' '))
        .attr('fill', palette.accentSoft)
        .attr('stroke', gUrl('brass-grad'))
        .attr('stroke-width', 2)
        .attr('stroke-linejoin', 'round');

      chakraOuterDisc
        .append('circle')
        .attr('r', R * 0.68)
        .attr('fill', 'none')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.6);

      // Counter-rotating 8-point Ashtalakshmi / Sudarshana Star
      chakraInnerStar = g.append('g');
      const starPts: string[] = [];
      for (let i = 0; i < 16; i += 1) {
        const a = (i / 16) * Math.PI * 2;
        const r = i % 2 === 0 ? R * 0.6 : R * 0.34;
        starPts.push(`${Math.cos(a) * r},${Math.sin(a) * r}`);
      }
      chakraInnerStar
        .append('polygon')
        .attr('points', starPts.join(' '))
        .attr('fill', palette.surface)
        .attr('fill-opacity', 0.7)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.5);

      chakraCore = g
        .append('circle')
        .attr('r', R * 0.24)
        .attr('fill', palette.surface)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 2);

      g.append('text')
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .attr('fill', palette.accent)
        .attr('font-family', '"Noto Serif Devanagari", Georgia, serif')
        .attr('font-size', Math.max(16, Math.round(minDim * 0.095)))
        .attr('font-weight', 700)
        .text(INSTRUMENT_GLYPHS[preset] || 'ॐ');
    } else if (mode === 'diya') {
      // DIYA AARTI FLAME (Carved Brass Deepam + Audio-Reactive Flame + Incense Smoke + Sparks)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const flameBaseY = height * 0.14;

      diyaAura = g
        .append('circle')
        .attr('cx', 0)
        .attr('cy', flameBaseY - 38)
        .attr('r', minDim * 0.38)
        .attr('fill', gUrl('mandala-glow'));

      // Expanding aarti halo rings around the flame
      diyaRings = g
        .selectAll<SVGCircleElement, number>('circle.diya-halo')
        .data([0, 1, 2])
        .join('circle')
        .attr('class', 'diya-halo')
        .attr('cx', 0)
        .attr('cy', flameBaseY - 36)
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.1)
        .attr('stroke-dasharray', (d) => (d === 1 ? '3 4' : 'none'));

      // Twin rising dhupa incense ribbons
      diyaIncenseLeft = g
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.5)
        .attr('stroke-opacity', 0.35)
        .attr('stroke-linecap', 'round');

      diyaIncenseRight = g
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.3)
        .attr('stroke-opacity', 0.35)
        .attr('stroke-linecap', 'round');

      // Live audio-reactive flame outer & bright inner core
      diyaFlameOuter = g
        .append('path')
        .attr('fill', gUrl('diya-flame-grad'))
        .attr('stroke', '#ea580c')
        .attr('stroke-width', 1);

      diyaFlameInner = g
        .append('path')
        .attr('fill', '#fef9c3')
        .attr('opacity', 0.92);

      // Rising golden aarti sparks
      diyaSparks = g
        .selectAll<SVGCircleElement, number>('circle.diya-spark')
        .data(d3.range(12))
        .join('circle')
        .attr('class', 'diya-spark pointer-events-none')
        .attr('r', 2)
        .attr('fill', '#fbbf24');

      // Traditional Carved Brass Temple Diya Lamp Bowl & Pedestal
      const diyaScale = isBackdrop ? Math.max(1.25, minDim / 270) : 1;
      const bowlW = isBackdrop ? Math.min(minDim * 0.28, width * 0.24) : Math.min(82, width * 0.16);
      const bowlH = 28 * diyaScale;
      const baseH = 38 * diyaScale;
      const bowlY = flameBaseY + 2;
      // Flame wick
      g.append('line')
        .attr('x1', 0)
        .attr('y1', bowlY + 4 * diyaScale)
        .attr('x2', 0)
        .attr('y2', bowlY - 6 * diyaScale)
        .attr('stroke', '#7c2d12')
        .attr('stroke-width', 2.4 * diyaScale)
        .attr('stroke-linecap', 'round');
      // Brass bowl
      g.append('path')
        .attr(
          'd',
          `M ${-bowlW} ${bowlY} Q ${-bowlW * 0.65} ${bowlY + bowlH} 0 ${bowlY + bowlH} Q ${bowlW * 0.65} ${bowlY + bowlH} ${bowlW} ${bowlY} Q 0 ${bowlY + 11 * diyaScale} ${-bowlW} ${bowlY} Z`
        )
        .attr('fill', gUrl('brass-grad'))
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.4);
      // Diya carved base rim
      g.append('path')
        .attr(
          'd',
          `M ${-bowlW * 0.42} ${bowlY + bowlH} L ${-bowlW * 0.55} ${bowlY + baseH} L ${bowlW * 0.55} ${bowlY + baseH} L ${bowlW * 0.42} ${bowlY + bowlH} Z`
        )
        .attr('fill', palette.accent)
        .attr('opacity', 0.85);
      // Sacred Rangoli baseline dots on altar
      g.append('line')
        .attr('x1', -width * 0.36)
        .attr('x2', width * 0.36)
        .attr('y1', bowlY + 40)
        .attr('y2', bowlY + 40)
        .attr('stroke', palette.border)
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '4 6');
    } else if (mode === 'spectrum') {
      const padX = 24;
      const maxBarHalf = height * 0.4;
      const barIndices = d3.range(barCount);

      xBandScale = d3
        .scaleBand<number>()
        .domain(barIndices)
        .range([padX, width - padX])
        .padding(0.28);

      yBarScale = d3.scaleLinear().domain([0, 255]).range([3, maxBarHalf]);

      stage
        .append('line')
        .attr('x1', padX)
        .attr('x2', width - padX)
        .attr('y1', cy)
        .attr('y2', cy)
        .attr('stroke', palette.border)
        .attr('stroke-width', 1);

      const barW = Math.max(3, xBandScale.bandwidth());
      const barGroup = stage.append('g');

      spectrumTopBars = barGroup
        .selectAll<SVGRectElement, number>('rect.spec-top')
        .data(barIndices)
        .join('rect')
        .attr('class', 'spec-top cursor-pointer')
        .attr('x', (d) => xBandScale!(d) ?? 0)
        .attr('width', barW)
        .attr('rx', Math.min(3, barW / 2))
        .attr('fill', gUrl('spectrum-grad'))
        .on('mouseenter', function (_event, idx) {
          d3.select(this).attr('opacity', 1);
          const bin = Math.min(92, Math.floor((idx / barCount) * 84) + 1);
          setHoverInfo({
            label: `Band ${idx + 1}`,
            freqHz: (bin * 44100) / 256,
            levelPct: Math.round(((freqBuf[bin] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      spectrumMirrorBars = barGroup
        .selectAll<SVGRectElement, number>('rect.spec-mirror')
        .data(barIndices)
        .join('rect')
        .attr('class', 'spec-mirror pointer-events-none')
        .attr('x', (d) => xBandScale!(d) ?? 0)
        .attr('width', barW)
        .attr('rx', Math.min(3, barW / 2))
        .attr('fill', palette.accent)
        .attr('opacity', palette.isDark ? 0.28 : 0.22);

      spectrumCaps = barGroup
        .selectAll<SVGCircleElement, number>('circle.spec-cap')
        .data(barIndices)
        .join('circle')
        .attr('class', 'spec-cap pointer-events-none')
        .attr('cx', (d) => (xBandScale!(d) ?? 0) + barW / 2)
        .attr('r', Math.min(2.2, barW / 2.2))
        .attr('fill', palette.secondary);
    } else if (mode === 'namalu') {
      // BALAJI NAMALU — Tirumala Venkateswara Thiruman, Srichurnam, Shankha & Sudarshana Chakra
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      namaluAura = g
        .append('circle')
        .attr('r', R * 1.1)
        .attr('fill', gUrl('mandala-glow'));

      // 24 Tirumala solar prabha rays behind the Namam
      namaluRays = g
        .append('g')
        .selectAll<SVGLineElement, number>('line.namalu-ray')
        .data(d3.range(24))
        .join('line')
        .attr('class', 'namalu-ray cursor-pointer')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.5)
        .attr('stroke-linecap', 'round')
        .on('mouseenter', (_event, idx) => {
          const bin = Math.min(72, idx * 2 + 2);
          setHoverInfo({
            label: `Tirumala Prabha ${idx + 1}`,
            freqHz: (bin * 44100) / 256,
            levelPct: Math.round(((freqBuf[bin] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      // Flanking Sacred Shankha (left) & Sudarshana Chakra (right) on wider viewports
      const flankOffset = Math.min(width * 0.28, R * 1.68);
      if (width >= 340) {
        namaluShankhaGroup = g
          .append('g')
          .attr('transform', `translate(${-flankOffset}, ${-R * 0.04})`)
          .attr('class', 'cursor-pointer')
          .on('mouseenter', () => {
            setHoverInfo({
              label: 'Panchajanya Shankha',
              freqHz: 256,
              levelPct: Math.round(((freqBuf[6] || 0) / 255) * 100),
            });
          })
          .on('mouseleave', () => setHoverInfo(null));

        const sR = R * 0.34;
        namaluShankhaGroup
          .append('path')
          .attr(
            'd',
            `M 0 ${-sR} C ${sR * 0.85} ${-sR}, ${sR * 1.1} ${-sR * 0.25}, ${sR * 0.72} ${sR * 0.45} C ${sR * 0.4} ${sR * 0.92}, ${sR * 0.08} ${sR * 1.08}, 0 ${sR * 1.15} C ${-sR * 0.55} ${sR * 0.82}, ${-sR * 0.95} ${sR * 0.3}, ${-sR * 0.82} ${-sR * 0.38} C ${-sR * 0.68} ${-sR * 0.88}, ${-sR * 0.25} ${-sR}, 0 ${-sR} Z`
          )
          .attr('fill', palette.isDark ? '#f5efe2' : '#fffdf8')
          .attr('fill-opacity', palette.isDark ? 0.2 : 0.92)
          .attr('stroke', palette.gold)
          .attr('stroke-width', 1.6);
        namaluShankhaGroup
          .append('path')
          .attr(
            'd',
            `M ${-sR * 0.25} ${-sR * 0.22} C ${sR * 0.15} ${-sR * 0.55}, ${sR * 0.52} ${-sR * 0.18}, ${sR * 0.32} ${sR * 0.22} C ${sR * 0.12} ${sR * 0.5}, ${-sR * 0.28} ${sR * 0.32}, ${-sR * 0.2} ${0}`
          )
          .attr('fill', 'none')
          .attr('stroke', palette.accent)
          .attr('stroke-width', 1.35)
          .attr('stroke-linecap', 'round');

        namaluChakraGroup = g
          .append('g')
          .attr('transform', `translate(${flankOffset}, ${-R * 0.04})`)
          .attr('class', 'cursor-pointer')
          .on('mouseenter', () => {
            setHoverInfo({
              label: 'Sudarshana Chakra',
              freqHz: 512,
              levelPct: Math.round(((freqBuf[14] || 0) / 255) * 100),
            });
          })
          .on('mouseleave', () => setHoverInfo(null));

        const cR = R * 0.36;
        namaluChakraGroup
          .append('circle')
          .attr('r', cR)
          .attr('fill', palette.accentSoft)
          .attr('stroke', palette.gold)
          .attr('stroke-width', 1.6);
        for (let i = 0; i < 12; i += 1) {
          const deg = i * 30;
          namaluChakraGroup
            .append('path')
            .attr('d', `M 0 ${-cR} L ${cR * 0.24} ${-cR * 1.28} L ${cR * 0.14} ${-cR * 0.92} Z`)
            .attr('transform', `rotate(${deg})`)
            .attr('fill', palette.gold);
        }
        namaluChakraGroup
          .append('circle')
          .attr('r', cR * 0.34)
          .attr('fill', palette.accent)
          .attr('stroke', palette.gold)
          .attr('stroke-width', 1.2);
      }

      // Main Balaji Namalu (Thiruman Urdhva Pundra + Vermilion Srichurnam)
      namaluCoreGroup = g.append('g');
      const uW = R * 0.68;
      const uTop = -R * 0.84;
      const uBot = R * 0.54;
      const outlineStroke = palette.isDark ? palette.gold : '#b45309';

      // Subtle golden lotus pedestal beneath the Namam
      namaluCoreGroup
        .append('path')
        .attr(
          'd',
          `M ${-uW * 0.52} ${uBot + R * 0.26} Q 0 ${uBot + R * 0.1} ${uW * 0.52} ${uBot + R * 0.26} Q 0 ${uBot + R * 0.38} ${-uW * 0.52} ${uBot + R * 0.26} Z`
        )
        .attr('fill', gUrl('brass-grad'))
        .attr('stroke', outlineStroke)
        .attr('stroke-width', 1.1);

      // Thick outer Thiruman white U-crest (drawn as sculpted filled path for authentic temple look)
      const outerPath = `
        M ${-uW} ${uTop}
        L ${-uW * 0.62} ${uTop}
        L ${-uW * 0.56} ${uBot * 0.55}
        Q ${-uW * 0.52} ${uBot * 0.92} 0 ${uBot * 0.92}
        Q ${uW * 0.52} ${uBot * 0.92} ${uW * 0.56} ${uBot * 0.55}
        L ${uW * 0.62} ${uTop}
        L ${uW} ${uTop}
        L ${uW * 0.92} ${uBot * 0.6}
        Q ${uW * 0.88} ${uBot + R * 0.22} 0 ${uBot + R * 0.22}
        Q ${-uW * 0.88} ${uBot + R * 0.22} ${-uW * 0.92} ${uBot * 0.6}
        Z
      `;
      namaluCoreGroup
        .append('path')
        .attr('d', outerPath)
        .attr('fill', '#fffdf7')
        .attr('stroke', outlineStroke)
        .attr('stroke-width', 2)
        .attr('stroke-linejoin', 'round');

      // Central Vermilion Srichurnam (Mother Lakshmi's sacred flame mark)
      namaluSrichurnam = namaluCoreGroup
        .append('path')
        .attr(
          'd',
          `M 0 ${uTop + R * 0.08} C ${uW * 0.16} ${-R * 0.18}, ${uW * 0.24} ${uBot * 0.45}, 0 ${uBot * 0.84} C ${-uW * 0.24} ${uBot * 0.45}, ${-uW * 0.16} ${-R * 0.18}, 0 ${uTop + R * 0.08} Z`
        )
        .attr('fill', gUrl('kumkum-grad'))
        .attr('stroke', '#7f1d1d')
        .attr('stroke-width', 1.1)
        .attr('class', 'cursor-pointer')
        .on('mouseenter', () => {
          setHoverInfo({
            label: 'Srichurnam · Venkateswara Namam',
            freqHz: 432,
            levelPct: Math.round(((freqBuf[10] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));
    } else if (mode === 'shiva-namam') {
      // SHIVA NAMAM (Tripundra — 3 sacred Vibhuti ash stripes, glowing Kumkum Bindu & Crescent Moon)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      shivaAura = g
        .append('circle')
        .attr('r', R * 1.12)
        .attr('fill', gUrl('mandala-glow'));

      shivaRings = g
        .append('g')
        .selectAll<SVGCircleElement, number>('circle.shiva-ring')
        .data([0, 1, 2])
        .join('circle')
        .attr('class', 'shiva-ring')
        .attr('fill', 'none')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.1)
        .attr('stroke-dasharray', (idx) => (idx === 1 ? '4 5' : 'none'));

      shivaRays = g
        .append('g')
        .selectAll<SVGLineElement, number>('line.shiva-ray')
        .data(d3.range(18))
        .join('line')
        .attr('class', 'shiva-ray')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.2)
        .attr('stroke-linecap', 'round');

      // Crescent Moon (Chandrakala) crowning the Tripundra
      shivaCrescentGroup = g.append('g').attr('transform', `translate(0, ${-R * 0.72})`);
      shivaCrescentGroup
        .append('path')
        .attr(
          'd',
          `M ${-R * 0.34} ${-R * 0.14} A ${R * 0.36} ${R * 0.36} 0 1 0 ${R * 0.34} ${-R * 0.14} A ${R * 0.28} ${R * 0.25} 0 1 1 ${-R * 0.34} ${-R * 0.14} Z`
        )
        .attr('fill', palette.isDark ? '#fef3c7' : palette.gold)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1);

      // Three Arched Vibhuti Stripes (Tripundra: Iccha, Jnana, Kriya Shakti)
      const stripeNames = ['Iccha Shakti (Upper Vibhuti)', 'Jnana Shakti (Middle Vibhuti)', 'Kriya Shakti (Lower Vibhuti)'];
      const stripeStroke = palette.isDark ? '#a8a095' : '#78716c';
      shivaStripes = g
        .append('g')
        .selectAll<SVGPathElement, number>('path.tripundra-stripe')
        .data([0, 1, 2])
        .join('path')
        .attr('class', 'tripundra-stripe cursor-pointer')
        .attr('fill', gUrl('vibhuti-grad'))
        .attr('stroke', stripeStroke)
        .attr('stroke-width', 1.45)
        .on('mouseenter', (_event, idx) => {
          const bin = idx === 0 ? 4 : idx === 1 ? 14 : 32;
          setHoverInfo({
            label: stripeNames[idx],
            freqHz: (bin * 44100) / 256,
            levelPct: Math.round(((freqBuf[bin] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      // Glowing Central Kumkum Bindu / Third Eye
      shivaBinduOuter = g
        .append('circle')
        .attr('cy', R * 0.04)
        .attr('r', R * 0.2)
        .attr('fill', palette.accentSoft)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.5);

      shivaBinduCore = g
        .append('circle')
        .attr('cy', R * 0.04)
        .attr('r', R * 0.125)
        .attr('fill', gUrl('kumkum-grad'))
        .attr('stroke', '#7f1d1d')
        .attr('stroke-width', 1.2)
        .attr('class', 'cursor-pointer')
        .on('mouseenter', () => {
          setHoverInfo({
            label: 'Agya Kumkum Bindu',
            freqHz: 136.1,
            levelPct: Math.round(((freqBuf[3] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));
    } else if (mode === 'swastik') {
      // SWASTIK — Auspicious Clockwise Vedic Swastika, 4 Sacred Bindus & 8-Petal Lotus Aura
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      swastikAura = g
        .append('circle')
        .attr('r', R * 1.12)
        .attr('fill', gUrl('mandala-glow'));

      swastikRays = g
        .append('g')
        .selectAll<SVGLineElement, number>('line.swastik-ray')
        .data(d3.range(16))
        .join('line')
        .attr('class', 'swastik-ray')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.4)
        .attr('stroke-linecap', 'round');

      swastikLotusRing = g.append('g');
      for (let i = 0; i < 8; i += 1) {
        const deg = i * 45;
        swastikLotusRing
          .append('path')
          .attr(
            'd',
            `M 0 ${-R * 0.72} C ${R * 0.19} ${-R * 0.88}, ${R * 0.14} ${-R * 1.03}, 0 ${-R * 1.08} C ${-R * 0.14} ${-R * 1.03}, ${-R * 0.19} ${-R * 0.88}, 0 ${-R * 0.72} Z`
          )
          .attr('transform', `rotate(${deg})`)
          .attr('fill', palette.accentSoft)
          .attr('stroke', palette.gold)
          .attr('stroke-width', 1.15);
      }

      // Clockwise Ceremonial Hindu Swastik (4 right-facing arms with gentle temple curve)
      swastikBodyGroup = g.append('g');
      const arm = R * 0.54;
      const hook = R * 0.44;
      const swastikStroke = palette.isDark ? '#ef4444' : '#b91c1c';
      const armWidth = Math.max(7, R * 0.145);

      const arms = [
        // Vertical & horizontal central cross + clockwise hooks with subtle auspicious curve
        `M 0 ${-arm} L 0 ${arm}`,
        `M ${-arm} 0 L ${arm} 0`,
        `M 0 ${-arm} Q ${hook * 0.55} ${-arm - hook * 0.12} ${hook} ${-arm + hook * 0.08}`,
        `M ${arm} 0 Q ${arm + hook * 0.12} ${hook * 0.55} ${arm - hook * 0.08} ${hook}`,
        `M 0 ${arm} Q ${-hook * 0.55} ${arm + hook * 0.12} ${-hook} ${arm - hook * 0.08}`,
        `M ${-arm} 0 Q ${-arm - hook * 0.12} ${-hook * 0.55} ${-arm + hook * 0.08} ${-hook}`,
      ];

      // Golden border glow behind crimson Swastik
      arms.forEach((d) => {
        swastikBodyGroup!
          .append('path')
          .attr('d', d)
          .attr('fill', 'none')
          .attr('stroke', palette.gold)
          .attr('stroke-width', armWidth + 3.2)
          .attr('stroke-linecap', 'round')
          .attr('stroke-linejoin', 'round')
          .attr('stroke-opacity', 0.75);
        swastikBodyGroup!
          .append('path')
          .attr('d', d)
          .attr('fill', 'none')
          .attr('stroke', swastikStroke)
          .attr('stroke-width', armWidth)
          .attr('stroke-linecap', 'round')
          .attr('stroke-linejoin', 'round');
      });

      const dotOff = arm * 0.52;
      const binduCoords: Array<[number, number]> = [
        [-dotOff, -dotOff],
        [dotOff, -dotOff],
        [dotOff, dotOff],
        [-dotOff, dotOff],
      ];
      swastikBindus = swastikBodyGroup
        .selectAll<SVGCircleElement, [number, number]>('circle.swastik-bindu')
        .data(binduCoords)
        .join('circle')
        .attr('class', 'swastik-bindu cursor-pointer')
        .attr('cx', (d) => d[0])
        .attr('cy', (d) => d[1])
        .attr('r', Math.max(4, R * 0.085))
        .attr('fill', palette.gold)
        .attr('stroke', swastikStroke)
        .attr('stroke-width', 1.6)
        .on('mouseenter', (_event, _d) => {
          setHoverInfo({
            label: 'Mangala Swastik Bindu',
            freqHz: 288,
            levelPct: Math.round(((freqBuf[8] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));
    } else if (mode === 'vel') {
      // MURUGAN VEL — Lord Murugan's Shakti Vel Spear with Tripundra & Peacock-Plume Halo
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.44;

      velAura = g
        .append('circle')
        .attr('r', R * 1.08)
        .attr('fill', gUrl('mandala-glow'));

      // 11-feather Peacock Plume (Mayura) fan radiating behind the Vel
      const plumeAngles = d3.range(-75, 76, 15);
      const plumeGroup = g.append('g').attr('transform', `translate(0, ${R * 0.25})`);

      velPlumes = plumeGroup
        .selectAll<SVGLineElement, number>('line.vel-plume')
        .data(plumeAngles)
        .join('line')
        .attr('class', 'vel-plume')
        .attr('stroke', gUrl('peacock-grad'))
        .attr('stroke-width', 2)
        .attr('stroke-linecap', 'round');

      velPlumeEyes = plumeGroup
        .selectAll<SVGCircleElement, number>('circle.vel-eye')
        .data(plumeAngles)
        .join('circle')
        .attr('class', 'vel-eye cursor-pointer')
        .attr('r', 5.2)
        .attr('fill', '#0d9488')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.8)
        .on('mouseenter', (_event, deg) => {
          const idx = Math.round((deg + 75) / 15);
          const bin = Math.min(64, idx * 4 + 2);
          setHoverInfo({
            label: `Mayura Plume ${idx + 1}`,
            freqHz: (bin * 44100) / 256,
            levelPct: Math.round(((freqBuf[bin] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      // Shakti Vel Spear (Leaf-shaped blade + Tripundra + Kumkum Bindu + Ornate Shaft)
      velBodyGroup = g.append('g');
      const tipY = -R * 0.92;
      const bladeMidY = -R * 0.24;
      const bladeBaseY = R * 0.08;
      const bladeW = R * 0.44;

      // Vertical Spear Shaft
      velBodyGroup
        .append('line')
        .attr('x1', 0)
        .attr('y1', bladeBaseY - 4)
        .attr('x2', 0)
        .attr('y2', R * 0.94)
        .attr('stroke', gUrl('brass-grad'))
        .attr('stroke-width', 4.6)
        .attr('stroke-linecap', 'round');

      // Decorative collar rings on shaft
      [bladeBaseY + 6, bladeBaseY + 14].forEach((ry, idx) => {
        velBodyGroup!
          .append('ellipse')
          .attr('cx', 0)
          .attr('cy', ry)
          .attr('rx', idx === 0 ? 11 : 8)
          .attr('ry', 3)
          .attr('fill', palette.gold)
          .attr('stroke', palette.accent)
          .attr('stroke-width', 1.1);
      });

      // Leaf-shaped golden Shakti Vel blade
      velBodyGroup
        .append('path')
        .attr(
          'd',
          `M 0 ${tipY} C ${bladeW * 0.95} ${bladeMidY - R * 0.2}, ${bladeW * 1.05} ${bladeBaseY - R * 0.14}, 0 ${bladeBaseY} C ${-bladeW * 1.05} ${bladeBaseY - R * 0.14}, ${-bladeW * 0.95} ${bladeMidY - R * 0.2}, 0 ${tipY} Z`
        )
        .attr('fill', gUrl('brass-grad'))
        .attr('stroke', palette.isDark ? '#fef08a' : '#92400e')
        .attr('stroke-width', 1.9);

      // Central golden ridge on Vel blade
      velBodyGroup
        .append('line')
        .attr('x1', 0)
        .attr('y1', tipY + 10)
        .attr('x2', 0)
        .attr('y2', bladeBaseY - 5)
        .attr('stroke', '#fffbeb')
        .attr('stroke-opacity', 0.65)
        .attr('stroke-width', 1.3);

      // Three sacred white Vibhuti (Tripundra) stripes across the Vel blade
      [-R * 0.44, -R * 0.34, -R * 0.24].forEach((sy, idx) => {
        const halfW = idx === 1 ? bladeW * 0.56 : bladeW * 0.44;
        velBodyGroup!
          .append('path')
          .attr('d', `M ${-halfW} ${sy} Q 0 ${sy - 3} ${halfW} ${sy}`)
          .attr('fill', 'none')
          .attr('stroke', '#ffffff')
          .attr('stroke-width', 2.4)
          .attr('stroke-linecap', 'round');
      });

      // Central Crimson Kumkum Bindu on the Vel
      velBindu = velBodyGroup
        .append('circle')
        .attr('cx', 0)
        .attr('cy', -R * 0.34)
        .attr('r', 4.6)
        .attr('fill', gUrl('kumkum-grad'))
        .attr('stroke', '#fffbeb')
        .attr('stroke-width', 1.1)
        .attr('class', 'cursor-pointer')
        .on('mouseenter', () => {
          setHoverInfo({
            label: 'Vel Muruga · Om Saravana Bhava',
            freqHz: 396,
            levelPct: Math.round(((freqBuf[9] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));
    } else if (mode === 'trishul') {
      // TRISHUL & DAMARU — Towering Shiva Trident & Oscillating Cosmic Drum
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.44;

      trishulAura = g
        .append('circle')
        .attr('r', R * 1.1)
        .attr('fill', gUrl('mandala-glow'));

      // 6 concentric Damaru acoustic sound-wave arcs (3 left, 3 right)
      trishulSoundArcs = g
        .append('g')
        .selectAll<SVGPathElement, number>('path.damaru-arc')
        .data([-3, -2, -1, 1, 2, 3])
        .join('path')
        .attr('class', 'damaru-arc')
        .attr('fill', 'none')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.7)
        .attr('stroke-linecap', 'round');

      trishulBodyGroup = g.append('g');
      const topY = -R * 0.94;
      const prongBaseY = -R * 0.14;
      const prongW = R * 0.56;

      // Central Trident Shaft
      trishulBodyGroup
        .append('line')
        .attr('x1', 0)
        .attr('y1', topY + 14)
        .attr('x2', 0)
        .attr('y2', R * 0.94)
        .attr('stroke', gUrl('brass-grad'))
        .attr('stroke-width', 4.4)
        .attr('stroke-linecap', 'round');

      // Central Spear Tip
      trishulBodyGroup
        .append('path')
        .attr('d', `M 0 ${topY} L ${-R * 0.14} ${topY + R * 0.28} L 0 ${topY + R * 0.22} L ${R * 0.14} ${topY + R * 0.28} Z`)
        .attr('fill', palette.gold)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.2);

      // Curved Outer Prongs of the Trishul
      trishulBodyGroup
        .append('path')
        .attr(
          'd',
          `M ${-prongW} ${topY + R * 0.22} C ${-prongW * 1.08} ${prongBaseY - R * 0.08}, ${-prongW * 0.5} ${prongBaseY + R * 0.04}, 0 ${prongBaseY} C ${prongW * 0.5} ${prongBaseY + R * 0.04}, ${prongW * 1.08} ${prongBaseY - R * 0.08}, ${prongW} ${topY + R * 0.22}`
        )
        .attr('fill', 'none')
        .attr('stroke', gUrl('brass-grad'))
        .attr('stroke-width', 4.2)
        .attr('stroke-linecap', 'round');

      // Outer barbed tips
      trishulBodyGroup
        .append('path')
        .attr('d', `M ${-prongW} ${topY + R * 0.22} l -7 9 M ${prongW} ${topY + R * 0.22} l 7 9`)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 2.4)
        .attr('stroke-linecap', 'round');

      // Hourglass Damaru Drum tied to the shaft
      const dY = R * 0.34;
      const dW = R * 0.38;
      const dH = R * 0.24;
      trishulBodyGroup
        .append('path')
        .attr('d', `M ${-dW} ${dY - dH} L ${dW} ${dY + dH} L ${dW} ${dY - dH} L ${-dW} ${dY + dH} Z`)
        .attr('fill', palette.accentSoft)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 2)
        .attr('stroke-linejoin', 'round')
        .attr('class', 'cursor-pointer')
        .on('mouseenter', () => {
          setHoverInfo({
            label: 'Shiva Damaru · Cosmic Rhythm',
            freqHz: Math.max(80, Math.round(latestPropsRef.current.bpm * 2.4)),
            levelPct: Math.round(((freqBuf[12] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      // Rhythmic Damaru knocker beads
      trishulBeadLeft = trishulBodyGroup
        .append('circle')
        .attr('cx', -dW - 10)
        .attr('cy', dY)
        .attr('r', 4)
        .attr('fill', palette.gold)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.2);
      trishulBeadRight = trishulBodyGroup
        .append('circle')
        .attr('cx', dW + 10)
        .attr('cy', dY)
        .attr('r', 4)
        .attr('fill', palette.gold)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.2);
    } else if (mode === 'shankha') {
      // SACRED SHANKHA — Right-whorled Dakshinavarti Conch & Concentric Nada Waves
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      shankhaAura = g
        .append('circle')
        .attr('r', R * 1.12)
        .attr('fill', gUrl('mandala-glow'));

      shankhaWaves = g
        .append('g')
        .selectAll<SVGCircleElement, number>('circle.shankha-wave')
        .data([0, 1, 2, 3])
        .join('circle')
        .attr('class', 'shankha-wave')
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.2)
        .attr('stroke-dasharray', (idx) => (idx % 2 === 1 ? '4 5' : 'none'));

      shankhaRays = g
        .append('g')
        .selectAll<SVGLineElement, number>('line.shankha-ray')
        .data(d3.range(20))
        .join('line')
        .attr('class', 'shankha-ray')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.4)
        .attr('stroke-linecap', 'round');

      shankhaShellGroup = g.append('g');
      const s = R * 0.72;
      // Sculpted Dakshinavarti Conch body
      shankhaShellGroup
        .append('path')
        .attr(
          'd',
          `M 0 ${-s * 1.04} C ${s * 0.78} ${-s * 1.02}, ${s * 1.15} ${-s * 0.36}, ${s * 0.92} ${s * 0.25} C ${s * 0.68} ${s * 0.8}, ${s * 0.22} ${s * 1.02}, 0 ${s * 1.14} C ${-s * 0.45} ${s * 0.92}, ${-s * 0.95} ${s * 0.46}, ${-s * 0.98} ${-s * 0.14} C ${-s} ${-s * 0.68}, ${-s * 0.52} ${-s * 1.04}, 0 ${-s * 1.04} Z`
        )
        .attr('fill', palette.isDark ? '#f5efe2' : '#fffdf8')
        .attr('fill-opacity', palette.isDark ? 0.18 : 0.94)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 2.2)
        .attr('class', 'cursor-pointer')
        .on('mouseenter', () => {
          setHoverInfo({
            label: 'Panchajanya Shankha · Nada Brahma',
            freqHz: 256,
            levelPct: Math.round(((freqBuf[6] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      // Golden spiral inner aperture & fluted shell whorls
      shankhaShellGroup
        .append('path')
        .attr(
          'd',
          `M ${-s * 0.35} ${-s * 0.22} C ${-s * 0.12} ${-s * 0.65}, ${s * 0.55} ${-s * 0.52}, ${s * 0.58} ${-s * 0.04} C ${s * 0.6} ${s * 0.42}, ${s * 0.08} ${s * 0.56}, ${-s * 0.22} ${s * 0.3} C ${-s * 0.42} ${s * 0.12}, ${-s * 0.28} ${-s * 0.22}, ${s * 0.04} ${-s * 0.18} C ${s * 0.24} ${-s * 0.15}, ${s * 0.28} ${s * 0.08}, ${s * 0.1} ${s * 0.15}`
        )
        .attr('fill', 'none')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 2)
        .attr('stroke-linecap', 'round');

      // Shell whorl bands toward the tapering spire
      shankhaShellGroup
        .append('path')
        .attr('d', `M ${-s * 0.42} ${s * 0.62} Q 0 ${s * 0.48} ${s * 0.42} ${s * 0.62}`)
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.4);
      shankhaShellGroup
        .append('path')
        .attr('d', `M ${-s * 0.26} ${s * 0.84} Q 0 ${s * 0.74} ${s * 0.26} ${s * 0.84}`)
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.3);
    } else if (mode === 'kodanda') {
      // RAMA KODANDA — Double-recurve Sacred Bow, Live Waveform Bowstring & Radiant Arrow
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      kodandaAura = g
        .append('circle')
        .attr('r', R * 1.1)
        .attr('fill', gUrl('mandala-glow'));

      // Solar resonance target rings ahead of the arrow
      kodandaTargetRings = g
        .append('g')
        .attr('transform', `translate(${R * 0.88}, 0)`)
        .selectAll<SVGCircleElement, number>('circle.kodanda-target')
        .data([0, 1, 2])
        .join('circle')
        .attr('class', 'kodanda-target')
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.15);

      const bowTopY = -R * 0.92;
      const bowBotY = R * 0.92;
      const bowTipX = -R * 0.56;
      const bowGripX = R * 0.16;

      // Live audio-reactive vibrating bowstring
      kodandaString = g
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', palette.isDark ? '#fde68a' : palette.accent)
        .attr('stroke-width', 1.7)
        .attr('stroke-linecap', 'round');

      // Double-recurve golden Kodanda Bow stave
      g.append('path')
        .attr(
          'd',
          `M ${bowTipX} ${bowTopY} C ${R * 0.08} ${-R * 0.72}, ${R * 0.02} ${-R * 0.24}, ${bowGripX} 0 C ${R * 0.02} ${R * 0.24}, ${R * 0.08} ${R * 0.72}, ${bowTipX} ${bowBotY}`
        )
        .attr('fill', 'none')
        .attr('stroke', gUrl('brass-grad'))
        .attr('stroke-width', 5)
        .attr('stroke-linecap', 'round')
        .attr('class', 'cursor-pointer')
        .on('mouseenter', () => {
          setHoverInfo({
            label: 'Kodanda Dhanush · Sri Rama',
            freqHz: 320,
            levelPct: Math.round(((freqBuf[8] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      // Ornate notched Golden Arrow
      kodandaArrowGroup = g.append('g');
      kodandaArrowGroup
        .append('line')
        .attr('x1', -R * 0.84)
        .attr('y1', 0)
        .attr('x2', R * 0.96)
        .attr('y2', 0)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 2.4)
        .attr('stroke-linecap', 'round');
      // Arrowhead
      kodandaArrowGroup
        .append('path')
        .attr('d', `M ${R * 0.68} ${-R * 0.17} L ${R * 1.06} 0 L ${R * 0.68} ${R * 0.17} L ${R * 0.78} 0 Z`)
        .attr('fill', gUrl('kumkum-grad'))
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.2);
      // Fletching feathers
      kodandaArrowGroup
        .append('path')
        .attr('d', `M ${-R * 0.88} ${-R * 0.12} L ${-R * 0.68} 0 L ${-R * 0.88} ${R * 0.12}`)
        .attr('fill', 'none')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.8)
        .attr('stroke-linecap', 'round');
    } else if (mode === 'om-pranava') {
      // OM PRANAVA — Grand Luminous ॐ Framed by Counter-Rotating Vedic Geometric Rings
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      omAura = g
        .append('circle')
        .attr('r', R * 1.12)
        .attr('fill', gUrl('mandala-glow'));

      omOuterRing = g.append('g');
      omOuterRing
        .append('circle')
        .attr('r', R * 0.96)
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.2)
        .attr('stroke-dasharray', '4 6');
      for (let i = 0; i < 12; i += 1) {
        const deg = i * 30;
        omOuterRing
          .append('path')
          .attr('d', `M 0 ${-R * 0.78} L ${R * 0.08} ${-R * 0.93} L ${-R * 0.08} ${-R * 0.93} Z`)
          .attr('transform', `rotate(${deg})`)
          .attr('fill', palette.accentSoft)
          .attr('stroke', palette.gold)
          .attr('stroke-width', 0.9);
      }

      omInnerRing = g.append('g');
      omInnerRing
        .append('circle')
        .attr('r', R * 0.7)
        .attr('fill', palette.surface)
        .attr('fill-opacity', 0.55)
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1.5);

      omStarDots = g
        .append('g')
        .selectAll<SVGCircleElement, number>('circle.om-star')
        .data(d3.range(24))
        .join('circle')
        .attr('class', 'om-star cursor-pointer')
        .attr('r', 2.4)
        .attr('fill', palette.gold)
        .on('mouseenter', (_event, idx) => {
          const bin = Math.min(72, idx * 2 + 1);
          setHoverInfo({
            label: `Pranava Harmonic ${idx + 1}`,
            freqHz: (bin * 44100) / 256,
            levelPct: Math.round(((freqBuf[bin] || 0) / 255) * 100),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      omGlyphText = g
        .append('text')
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'central')
        .attr('dy', '0.06em')
        .attr('font-size', Math.max(46, Math.round(R * 1.02)))
        .attr('font-family', '"Noto Serif Devanagari", "Tiro Devanagari Sanskrit", Georgia, serif')
        .attr('font-weight', '600')
        .attr('fill', gUrl('brass-grad'))
        .attr('stroke', palette.isDark ? '#fef08a' : '#7c2d12')
        .attr('stroke-width', 0.75)
        .text('ॐ');
    } else if (mode === 'krishna-flute') {
      // KRISHNA FLUTE (Murali Bansuri, Mor Pankh Peacock Feather & Flowing Nada Ribbons)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;
      const fluteLen = Math.min(width * 0.66, R * 3.1);

      fluteAura = g.append('circle').attr('r', R * 1.15).attr('fill', gUrl('mandala-glow'));

      fluteNadaWaveA = g
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.7)
        .attr('stroke-linecap', 'round')
        .attr('stroke-opacity', 0.72);
      fluteNadaWaveB = g
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', '#0284c7')
        .attr('stroke-width', 1.25)
        .attr('stroke-linecap', 'round')
        .attr('stroke-opacity', 0.56);

      fluteSparks = g
        .selectAll<SVGCircleElement, number>('circle.flute-spark')
        .data(d3.range(16))
        .join('circle')
        .attr('class', 'flute-spark')
        .attr('r', 2.4)
        .attr('fill', (_, i) => (i % 3 === 0 ? '#0ea5e9' : i % 2 === 0 ? palette.gold : palette.accent))
        .attr('opacity', 0.75);

      fluteBodyGroup = g.append('g').attr('transform', 'rotate(-14)');

      // Peacock Feather (Mor Pankh) arching gracefully behind the flute
      fluteFeatherGroup = fluteBodyGroup
        .append('g')
        .attr('transform', `translate(${(-fluteLen * 0.16).toFixed(1)}, ${(-R * 0.08).toFixed(1)})`);

      // Quill & fanning barbs
      fluteFeatherGroup
        .append('path')
        .attr(
          'd',
          `M 0 ${R * 0.24} Q ${-R * 0.12} ${-R * 0.28} ${R * 0.16} ${-R * 0.94}`
        )
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 2)
        .attr('stroke-linecap', 'round');

      // Outer emerald/teal feather halo
      fluteFeatherGroup
        .append('ellipse')
        .attr('cx', R * 0.15)
        .attr('cy', -R * 0.78)
        .attr('rx', R * 0.34)
        .attr('ry', R * 0.44)
        .attr('transform', `rotate(18, ${(R * 0.15).toFixed(1)}, ${(-R * 0.78).toFixed(1)})`)
        .attr('fill', gUrl('peacock-grad'))
        .attr('fill-opacity', 0.55)
        .attr('stroke', '#14b8a6')
        .attr('stroke-width', 1.2)
        .attr('stroke-dasharray', '4 3');

      // Golden middle oval of the Mor Pankh eye
      fluteFeatherGroup
        .append('ellipse')
        .attr('cx', R * 0.15)
        .attr('cy', -R * 0.78)
        .attr('rx', R * 0.2)
        .attr('ry', R * 0.27)
        .attr('transform', `rotate(18, ${(R * 0.15).toFixed(1)}, ${(-R * 0.78).toFixed(1)})`)
        .attr('fill', palette.gold)
        .attr('fill-opacity', 0.85);

      // Deep sapphire heart of the peacock eye
      fluteFeatherGroup
        .append('ellipse')
        .attr('cx', R * 0.16)
        .attr('cy', -R * 0.77)
        .attr('rx', R * 0.11)
        .attr('ry', R * 0.15)
        .attr('transform', `rotate(18, ${(R * 0.16).toFixed(1)}, ${(-R * 0.77).toFixed(1)})`)
        .attr('fill', '#1d4ed8')
        .attr('stroke', '#38bdf8')
        .attr('stroke-width', 1.2);

      // Bamboo Murali tube
      const tubeH = Math.max(12, R * 0.21);
      fluteBodyGroup
        .append('rect')
        .attr('x', -fluteLen / 2)
        .attr('y', -tubeH / 2)
        .attr('width', fluteLen)
        .attr('height', tubeH)
        .attr('rx', tubeH / 2)
        .attr('fill', gUrl('brass-grad'))
        .attr('stroke', palette.isDark ? '#fef08a' : '#7c2d12')
        .attr('stroke-width', 1.5);

      // Decorative silk & gold thread bindings along the bamboo flute
      [-0.44, -0.26, 0.34, 0.45].forEach((pos) => {
        fluteBodyGroup!
          .append('rect')
          .attr('x', fluteLen * pos - 3)
          .attr('y', -tubeH / 2 - 1)
          .attr('width', 6)
          .attr('height', tubeH + 2)
          .attr('rx', 2)
          .attr('fill', gUrl('kumkum-grad'))
          .attr('opacity', 0.9);
      });

      // Blowing hole + 6 finger swara holes (Sa Re Ga Ma Pa Dha Ni)
      const holePositions = [-0.35, -0.14, -0.05, 0.04, 0.13, 0.22, 0.31];
      fluteHoles = fluteBodyGroup
        .selectAll<SVGCircleElement, number>('circle.flute-hole')
        .data(d3.range(holePositions.length))
        .join('circle')
        .attr('class', 'flute-hole cursor-pointer')
        .attr('cx', (idx) => fluteLen * holePositions[idx])
        .attr('cy', 0)
        .attr('r', (idx) => (idx === 0 ? tubeH * 0.24 : tubeH * 0.2))
        .attr('fill', palette.isDark ? '#1c1917' : '#451a03')
        .attr('stroke', '#fef08a')
        .attr('stroke-width', 1.1)
        .on('mouseenter', function (_event, idx) {
          const swaras = ['Prana (Blow)', 'Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha'];
          setHoverInfo({
            label: `Murali ${swaras[idx] ?? 'Swara'}`,
            freqHz: Math.round(261 * Math.pow(1.12, idx)),
            levelPct: Math.min(100, Math.round((freqBuf[idx * 6 + 4] / 255) * 100)),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));

      // Silk tassel hanging from flute end
      fluteBodyGroup
        .append('path')
        .attr(
          'd',
          `M ${-fluteLen * 0.46} ${tubeH / 2} Q ${-fluteLen * 0.49} ${tubeH * 1.9} ${-fluteLen * 0.43} ${tubeH * 2.5}`
        )
        .attr('fill', 'none')
        .attr('stroke', gUrl('kumkum-grad'))
        .attr('stroke-width', 2.4)
        .attr('stroke-linecap', 'round');
    } else if (mode === 'veena') {
      // SARASWATI VEENA (Resonant Kudam, Twin Tumba, Yali Scroll & Vibrating Strings)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;
      const span = Math.min(width * 0.64, R * 3.0);

      veenaAura = g.append('circle').attr('r', R * 1.16).attr('fill', gUrl('mandala-glow'));

      veenaResonanceRings = g
        .selectAll<SVGCircleElement, number>('circle.veena-ring')
        .data([0, 1, 2])
        .join('circle')
        .attr('class', 'veena-ring')
        .attr('cx', -span * 0.34)
        .attr('cy', R * 0.14)
        .attr('r', (i) => R * (0.45 + i * 0.2))
        .attr('fill', 'none')
        .attr('stroke', (i) => (i === 0 ? palette.gold : palette.accent))
        .attr('stroke-width', (i) => (i === 0 ? 1.5 : 1))
        .attr('stroke-dasharray', (i) => (i === 2 ? '4 5' : 'none'))
        .attr('stroke-opacity', 0.45);

      veenaBodyGroup = g.append('g').attr('transform', 'rotate(-10)');

      // Main Resonator Gourd (Kudam) on the left
      veenaBodyGroup
        .append('ellipse')
        .attr('cx', -span * 0.34)
        .attr('cy', R * 0.08)
        .attr('rx', R * 0.44)
        .attr('ry', R * 0.39)
        .attr('fill', gUrl('brass-grad'))
        .attr('stroke', palette.isDark ? '#fef08a' : '#7c2d12')
        .attr('stroke-width', 1.8);

      // Decorative rosette soundhole on the Kudam
      veenaBodyGroup
        .append('circle')
        .attr('cx', -span * 0.34)
        .attr('cy', R * 0.08)
        .attr('r', R * 0.15)
        .attr('fill', 'none')
        .attr('stroke', palette.isDark ? '#1c1917' : '#fff7ed')
        .attr('stroke-width', 1.4)
        .attr('stroke-dasharray', '3 2');

      // Secondary upper gourd (Sorakkai) beneath the right neck
      veenaBodyGroup
        .append('circle')
        .attr('cx', span * 0.26)
        .attr('cy', R * 0.34)
        .attr('r', R * 0.22)
        .attr('fill', gUrl('brass-grad'))
        .attr('fill-opacity', 0.85)
        .attr('stroke', palette.isDark ? '#fef08a' : '#7c2d12')
        .attr('stroke-width', 1.4);

      // Dandi (Fretboard Neck)
      const neckH = Math.max(13, R * 0.2);
      veenaBodyGroup
        .append('rect')
        .attr('x', -span * 0.24)
        .attr('y', -neckH / 2)
        .attr('width', span * 0.64)
        .attr('height', neckH)
        .attr('rx', 4)
        .attr('fill', palette.isDark ? '#292524' : '#7c2d12')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.4);

      // 12 brass frets across the fretboard
      d3.range(12).forEach((idx) => {
        const fx = -span * 0.18 + (idx / 11) * (span * 0.5);
        veenaBodyGroup!
          .append('line')
          .attr('x1', fx)
          .attr('x2', fx)
          .attr('y1', -neckH * 0.46)
          .attr('y2', neckH * 0.46)
          .attr('stroke', palette.gold)
          .attr('stroke-width', 1.3)
          .attr('stroke-opacity', 0.78);
      });

      // Ornate Yali (Dragon-head scroll) curving downward at the right tip
      veenaBodyGroup
        .append('path')
        .attr(
          'd',
          `M ${span * 0.39} ${-neckH * 0.4} C ${span * 0.52} ${-neckH * 0.55} ${span * 0.54} ${R * 0.32} ${span * 0.42} ${R * 0.36} C ${span * 0.36} ${R * 0.37} ${span * 0.35} ${R * 0.18} ${span * 0.42} ${R * 0.16}`
        )
        .attr('fill', 'none')
        .attr('stroke', gUrl('brass-grad'))
        .attr('stroke-width', 4.5)
        .attr('stroke-linecap', 'round');

      // Bridge (Kudirai) on the Kudam
      veenaBodyGroup
        .append('rect')
        .attr('x', -span * 0.36)
        .attr('y', -neckH * 0.45)
        .attr('width', 8)
        .attr('height', neckH * 0.9)
        .attr('rx', 2)
        .attr('fill', '#fef08a');

      // 7 live audio-vibrating Saraswati Veena strings (4 melodic + 3 tala)
      veenaStrings = veenaBodyGroup
        .selectAll<SVGPathElement, number>('path.veena-string')
        .data(d3.range(7))
        .join('path')
        .attr('class', 'veena-string cursor-pointer')
        .attr('fill', 'none')
        .attr('stroke', (idx) => (idx < 4 ? '#fef08a' : palette.secondary))
        .attr('stroke-width', (idx) => (idx < 4 ? 1.45 : 1.0))
        .attr('stroke-opacity', (idx) => (idx < 4 ? 0.92 : 0.7))
        .on('mouseenter', function (_event, idx) {
          const names = ['Saranam (Sa)', 'Panchamam (Pa)', 'Mandaram (Sa)', 'Anumandaram (Pa)', 'Tala 1', 'Tala 2', 'Tala 3'];
          setHoverInfo({
            label: `Veena ${names[idx] ?? 'String'}`,
            freqHz: Math.round(130 + idx * 58),
            levelPct: Math.min(100, Math.round((freqBuf[idx * 7 + 3] / 255) * 100)),
          });
        })
        .on('mouseleave', () => setHoverInfo(null));
    } else if (mode === 'hamsa') {
      // SACRED HAMSA (Celestial Saraswati Swan with Fluttering Wings & Lotus Ripples)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      hamsaAura = g.append('circle').attr('r', R * 1.15).attr('fill', gUrl('mandala-glow'));

      // Expanding lotus-pond ripples beneath the Hamsa
      hamsaWaterRipples = g
        .selectAll<SVGEllipseElement, number>('ellipse.hamsa-ripple')
        .data([0, 1, 2, 3])
        .join('ellipse')
        .attr('class', 'hamsa-ripple')
        .attr('cx', 0)
        .attr('cy', R * 0.56)
        .attr('rx', (i) => R * (0.48 + i * 0.24))
        .attr('ry', (i) => R * (0.1 + i * 0.045))
        .attr('fill', 'none')
        .attr('stroke', (i) => (i % 2 === 0 ? palette.gold : palette.accent))
        .attr('stroke-width', 1.3)
        .attr('stroke-opacity', 0.45);

      hamsaBodyGroup = g.append('g');

      // Graceful arched swan body & S-curved neck
      hamsaBodyGroup
        .append('path')
        .attr(
          'd',
          `M ${-R * 0.72} ${R * 0.34}
           C ${-R * 0.62} ${R * 0.58} ${R * 0.25} ${R * 0.62} ${R * 0.46} ${R * 0.24}
           C ${R * 0.58} ${R * 0.02} ${R * 0.48} ${-R * 0.22} ${R * 0.34} ${-R * 0.42}
           C ${R * 0.24} ${-R * 0.58} ${R * 0.3} ${-R * 0.78} ${R * 0.46} ${-R * 0.76}
           C ${R * 0.56} ${-R * 0.74} ${R * 0.6} ${-R * 0.64} ${R * 0.54} ${-R * 0.56}
           C ${R * 0.46} ${-R * 0.56} ${R * 0.42} ${-R * 0.48} ${R * 0.48} ${-R * 0.32}
           C ${R * 0.66} ${-R * 0.04} ${R * 0.72} ${R * 0.42} ${R * 0.32} ${R * 0.56}
           C ${-R * 0.12} ${R * 0.68} ${-R * 0.62} ${R * 0.56} ${-R * 0.72} ${R * 0.34} Z`
        )
        .attr('fill', gUrl('vibhuti-grad'))
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.8);

      // Golden crown-crest & beak holding a luminous sacred pearl (Muktaphala)
      hamsaBodyGroup
        .append('path')
        .attr('d', `M ${R * 0.55} ${-R * 0.7} L ${R * 0.72} ${-R * 0.64} L ${R * 0.55} ${-R * 0.59} Z`)
        .attr('fill', gUrl('brass-grad'));

      hamsaBodyGroup
        .append('circle')
        .attr('cx', R * 0.74)
        .attr('cy', -R * 0.59)
        .attr('r', 4.2)
        .attr('fill', '#fef08a')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 1);

      // Swan eye
      hamsaBodyGroup
        .append('circle')
        .attr('cx', R * 0.47)
        .attr('cy', -R * 0.68)
        .attr('r', 2.4)
        .attr('fill', palette.isDark ? '#1c1917' : '#7c2d12');

      // Animated celestial wing plumes fanning gracefully upward
      hamsaWingGroup = hamsaBodyGroup
        .append('g')
        .attr('transform', `translate(${(-R * 0.06).toFixed(1)}, ${(R * 0.14).toFixed(1)})`);

      hamsaFeatherPlumes = hamsaWingGroup
        .selectAll<SVGPathElement, number>('path.hamsa-plume')
        .data(d3.range(7))
        .join('path')
        .attr('class', 'hamsa-plume')
        .attr('fill', (idx) => (idx % 2 === 0 ? gUrl('vibhuti-grad') : gUrl('brass-grad')))
        .attr('fill-opacity', (idx) => 0.88 - idx * 0.06)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.1);
    } else if (mode === 'narasimha') {
      // NARASIMHA SWAMY (Fierce Solar Lion Mane, Urdhva Pundra Tilak & Protective Chakra Halo)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      narasimhaAura = g.append('circle').attr('r', R * 1.2).attr('fill', gUrl('mandala-glow'));

      narasimhaHaloRing = g.append('g');
      narasimhaHaloRing
        .append('circle')
        .attr('r', R * 0.96)
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.4)
        .attr('stroke-dasharray', '6 4')
        .attr('stroke-opacity', 0.68);

      // 24 radiant solar mane flame-petals
      narasimhaManeRays = g
        .selectAll<SVGPathElement, number>('path.narasimha-mane')
        .data(d3.range(24))
        .join('path')
        .attr('class', 'narasimha-mane')
        .attr('fill', (_, idx) => (idx % 2 === 0 ? gUrl('diya-flame-grad') : gUrl('brass-grad')))
        .attr('fill-opacity', 0.85)
        .attr('stroke', palette.isDark ? '#fef08a' : '#9a3412')
        .attr('stroke-width', 0.9);

      narasimhaFaceGroup = g.append('g');

      // Majestic Simha (Lion) visage shield
      narasimhaFaceGroup
        .append('path')
        .attr(
          'd',
          `M 0 ${-R * 0.56}
           C ${R * 0.36} ${-R * 0.54} ${R * 0.52} ${-R * 0.24} ${R * 0.46} ${R * 0.12}
           C ${R * 0.42} ${R * 0.4} ${R * 0.22} ${R * 0.58} 0 ${R * 0.62}
           C ${-R * 0.22} ${R * 0.58} ${-R * 0.42} ${R * 0.4} ${-R * 0.46} ${R * 0.12}
           C ${-R * 0.52} ${-R * 0.24} ${-R * 0.36} ${-R * 0.54} 0 ${-R * 0.56} Z`
        )
        .attr('fill', palette.isDark ? '#291c14' : '#fff7ed')
        .attr('stroke', gUrl('brass-grad'))
        .attr('stroke-width', 2.4);

      // Vaishnava Urdhva Pundra (Tirunamam) glowing on Narasimha's forehead
      narasimhaFaceGroup
        .append('path')
        .attr(
          'd',
          `M ${-R * 0.14} ${-R * 0.42} L ${-R * 0.12} ${-R * 0.16} Q 0 ${-R * 0.08} ${R * 0.12} ${-R * 0.16} L ${R * 0.14} ${-R * 0.42}`
        )
        .attr('fill', 'none')
        .attr('stroke', gUrl('vibhuti-grad'))
        .attr('stroke-width', 3.4)
        .attr('stroke-linecap', 'round');

      narasimhaFaceGroup
        .append('line')
        .attr('x1', 0)
        .attr('x2', 0)
        .attr('y1', -R * 0.43)
        .attr('y2', -R * 0.13)
        .attr('stroke', gUrl('kumkum-grad'))
        .attr('stroke-width', 3.2)
        .attr('stroke-linecap', 'round');

      // Fierce luminous protective eyes (Surya & Chandra)
      narasimhaEyes = narasimhaFaceGroup
        .selectAll<SVGCircleElement, number>('circle.narasimha-eye')
        .data([-1, 1])
        .join('circle')
        .attr('class', 'narasimha-eye')
        .attr('cx', (sign) => sign * R * 0.2)
        .attr('cy', -R * 0.02)
        .attr('r', R * 0.075)
        .attr('fill', '#fef08a')
        .attr('stroke', '#ea580c')
        .attr('stroke-width', 2);

      // Stylized royal lion nose & fierce benevolent roar curves
      narasimhaFaceGroup
        .append('path')
        .attr('d', `M ${-R * 0.12} ${R * 0.14} L ${R * 0.12} ${R * 0.14} L 0 ${R * 0.28} Z`)
        .attr('fill', gUrl('brass-grad'));

      narasimhaFaceGroup
        .append('path')
        .attr(
          'd',
          `M ${-R * 0.24} ${R * 0.38} Q ${-R * 0.1} ${R * 0.26} 0 ${R * 0.34} Q ${R * 0.1} ${R * 0.26} ${R * 0.24} ${R * 0.38}`
        )
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 2.4)
        .attr('stroke-linecap', 'round');
    } else if (mode === 'hanuman-gada') {
      // HANUMAN VAJRA GADA (Ornate Golden Mace, Sindoor Aura & Protective Energy Rays)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      gadaAura = g.append('circle').attr('r', R * 1.14).attr('fill', gUrl('mandala-glow'));

      gadaRings = g
        .selectAll<SVGCircleElement, number>('circle.gada-ring')
        .data([0, 1, 2])
        .join('circle')
        .attr('class', 'gada-ring')
        .attr('r', (i) => R * (0.62 + i * 0.22))
        .attr('fill', 'none')
        .attr('stroke', (i) => (i === 1 ? '#ea580c' : palette.gold))
        .attr('stroke-width', (i) => (i === 0 ? 1.6 : 1.1))
        .attr('stroke-dasharray', (i) => (i === 2 ? '5 4' : 'none'))
        .attr('stroke-opacity', 0.48);

      gadaRays = g
        .selectAll<SVGLineElement, number>('line.gada-ray')
        .data(d3.range(16))
        .join('line')
        .attr('class', 'gada-ray')
        .attr('stroke', (_, idx) => (idx % 2 === 0 ? '#f97316' : palette.gold))
        .attr('stroke-width', 1.8)
        .attr('stroke-linecap', 'round');

      gadaBodyGroup = g.append('g');

      // Shaft (Danda) with pommel grip
      gadaBodyGroup
        .append('rect')
        .attr('x', -R * 0.065)
        .attr('y', -R * 0.88)
        .attr('width', R * 0.13)
        .attr('height', R * 1.02)
        .attr('rx', R * 0.05)
        .attr('fill', gUrl('brass-grad'))
        .attr('stroke', palette.isDark ? '#fef08a' : '#7c2d12')
        .attr('stroke-width', 1.4);

      // Top lotus pommel
      gadaBodyGroup
        .append('circle')
        .attr('cx', 0)
        .attr('cy', -R * 0.9)
        .attr('r', R * 0.12)
        .attr('fill', gUrl('kumkum-grad'))
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.6);

      // Fluted golden spherical Gada head
      gadaBodyGroup
        .append('circle')
        .attr('cx', 0)
        .attr('cy', R * 0.34)
        .attr('r', R * 0.46)
        .attr('fill', gUrl('brass-grad'))
        .attr('stroke', palette.isDark ? '#fef08a' : '#7c2d12')
        .attr('stroke-width', 2);

      // Vertical fluted melon ribs on the mace head
      [-0.24, -0.11, 0.11, 0.24].forEach((offset) => {
        gadaBodyGroup!
          .append('path')
          .attr(
            'd',
            `M 0 ${-R * 0.12} Q ${R * offset * 2.1} ${R * 0.34} 0 ${R * 0.8}`
          )
          .attr('fill', 'none')
          .attr('stroke', palette.isDark ? '#fef08a' : '#9a3412')
          .attr('stroke-width', 1.3)
          .attr('stroke-opacity', 0.72);
      });

      // Lower crown spike & sindoor tilak emblem
      gadaBodyGroup
        .append('path')
        .attr('d', `M ${-R * 0.12} ${R * 0.78} L 0 ${R * 0.98} L ${R * 0.12} ${R * 0.78} Z`)
        .attr('fill', gUrl('kumkum-grad'))
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.2);

      gadaBodyGroup
        .append('text')
        .attr('x', 0)
        .attr('y', R * 0.42)
        .attr('text-anchor', 'middle')
        .attr('font-size', Math.max(18, Math.round(R * 0.34)))
        .attr('font-family', '"Noto Serif Devanagari", Georgia, serif')
        .attr('font-weight', '700')
        .attr('fill', palette.isDark ? '#fef08a' : '#7c2d12')
        .text('राम');
    } else if (mode === 'lakshmi-lotus') {
      // LAKSHMI PADMA (3-Tier Silken Unfolding Lotus & Shimmering Suvarna Bindus)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      lakshmiAura = g.append('circle').attr('r', R * 1.18).attr('fill', gUrl('mandala-glow'));

      const initLakshmiUnfold = reducedMotion ? 0.95 : 0.24;

      // Tier 1: 16 Broad Silken Outer Padma Petals + botanical midrib veins
      const lakshmiOuterD = buildOrganicLotusPetalPath({
        innerR: R * 0.22,
        outerR: R * 1.05,
        maxHalfWidth: R * 0.21,
        unfold: initLakshmiUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });
      const lakshmiOuterVeinD = buildOrganicLotusVeinPath({
        innerR: R * 0.22,
        outerR: R * 1.05,
        maxHalfWidth: R * 0.21,
        unfold: initLakshmiUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });
      lakshmiOuterPetals = g.append('g');
      lakshmiOuterPetalPaths = lakshmiOuterPetals
        .selectAll<SVGPathElement, number>('path.lakshmi-outer-petal')
        .data(d3.range(16))
        .join('path')
        .attr('class', 'lakshmi-outer-petal')
        .attr('d', lakshmiOuterD)
        .attr('transform', (idx) => `rotate(${((idx / 16) * 360).toFixed(2)})`)
        .attr('fill', gUrl('lotus-outer-grad'))
        .attr('fill-opacity', palette.isDark ? 0.52 : 0.38)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.15)
        .attr('stroke-opacity', 0.72);
      lakshmiOuterVeins = lakshmiOuterPetals
        .selectAll<SVGPathElement, number>('path.lakshmi-outer-vein')
        .data(d3.range(16))
        .join('path')
        .attr('class', 'lakshmi-outer-vein')
        .attr('d', lakshmiOuterVeinD)
        .attr('transform', (idx) => `rotate(${((idx / 16) * 360).toFixed(2)})`)
        .attr('fill', 'none')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 0.75)
        .attr('stroke-linecap', 'round')
        .attr('stroke-opacity', palette.isDark ? 0.42 : 0.28);

      // Tier 2: 12 Mid-Crown Translucent Lotus Petals + veins (staggered)
      const lakshmiMidD = buildOrganicLotusPetalPath({
        innerR: R * 0.18,
        outerR: R * 0.9,
        maxHalfWidth: R * 0.2,
        unfold: initLakshmiUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });
      const lakshmiMidVeinD = buildOrganicLotusVeinPath({
        innerR: R * 0.18,
        outerR: R * 0.9,
        maxHalfWidth: R * 0.2,
        unfold: initLakshmiUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });
      lakshmiMidPetals = g.append('g');
      lakshmiMidPetalPaths = lakshmiMidPetals
        .selectAll<SVGPathElement, number>('path.lakshmi-mid-petal')
        .data(d3.range(12))
        .join('path')
        .attr('class', 'lakshmi-mid-petal')
        .attr('d', lakshmiMidD)
        .attr('transform', (idx) => `rotate(${((idx / 12) * 360 + 15).toFixed(2)})`)
        .attr('fill', gUrl('lotus-mid-grad'))
        .attr('fill-opacity', palette.isDark ? 0.5 : 0.36)
        .attr('stroke', '#fde68a')
        .attr('stroke-width', 1.1)
        .attr('stroke-opacity', 0.78);
      lakshmiMidVeins = lakshmiMidPetals
        .selectAll<SVGPathElement, number>('path.lakshmi-mid-vein')
        .data(d3.range(12))
        .join('path')
        .attr('class', 'lakshmi-mid-vein')
        .attr('d', lakshmiMidVeinD)
        .attr('transform', (idx) => `rotate(${((idx / 12) * 360 + 15).toFixed(2)})`)
        .attr('fill', 'none')
        .attr('stroke', '#fde68a')
        .attr('stroke-width', 0.7)
        .attr('stroke-linecap', 'round')
        .attr('stroke-opacity', palette.isDark ? 0.44 : 0.3);

      // Tier 3: 8 Inner Golden Heart Petals + veins
      const lakshmiInnerD = buildOrganicLotusPetalPath({
        innerR: R * 0.14,
        outerR: R * 0.74,
        maxHalfWidth: R * 0.18,
        unfold: initLakshmiUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });
      const lakshmiInnerVeinD = buildOrganicLotusVeinPath({
        innerR: R * 0.14,
        outerR: R * 0.74,
        maxHalfWidth: R * 0.18,
        unfold: initLakshmiUnfold,
        curlSway: 0,
        harmonicLift: 0,
      });
      lakshmiInnerPetals = g.append('g');
      lakshmiInnerPetalPaths = lakshmiInnerPetals
        .selectAll<SVGPathElement, number>('path.lakshmi-inner-petal')
        .data(d3.range(8))
        .join('path')
        .attr('class', 'lakshmi-inner-petal')
        .attr('d', lakshmiInnerD)
        .attr('transform', (idx) => `rotate(${((idx / 8) * 360 + 22.5).toFixed(2)})`)
        .attr('fill', gUrl('brass-grad'))
        .attr('fill-opacity', palette.isDark ? 0.56 : 0.42)
        .attr('stroke', '#fef08a')
        .attr('stroke-width', 1.25)
        .attr('stroke-opacity', 0.86);
      lakshmiInnerVeins = lakshmiInnerPetals
        .selectAll<SVGPathElement, number>('path.lakshmi-inner-vein')
        .data(d3.range(8))
        .join('path')
        .attr('class', 'lakshmi-inner-vein')
        .attr('d', lakshmiInnerVeinD)
        .attr('transform', (idx) => `rotate(${((idx / 8) * 360 + 22.5).toFixed(2)})`)
        .attr('fill', 'none')
        .attr('stroke', '#fef08a')
        .attr('stroke-width', 0.7)
        .attr('stroke-linecap', 'round')
        .attr('stroke-opacity', palette.isDark ? 0.48 : 0.34);

      // Subtle glowing stamen ring surrounding the sacred core
      lakshmiStamenRing = g
        .append('circle')
        .attr('r', R * 0.36)
        .attr('fill', 'none')
        .attr('stroke', '#fde68a')
        .attr('stroke-width', 1.2)
        .attr('stroke-dasharray', '2 5')
        .attr('stroke-opacity', 0.65);

      // Shimmering Suvarna (golden dewdrop/blessing) orbit droplets
      lakshmiCoins = g
        .selectAll<SVGCircleElement, number>('circle.lakshmi-coin')
        .data(d3.range(16))
        .join('circle')
        .attr('class', 'lakshmi-coin')
        .attr('r', 3.0)
        .attr('fill', '#fef08a')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 0.9);

      // Center sacred golden medallion with श्रीं Bija
      g.append('circle')
        .attr('r', R * 0.28)
        .attr('fill', palette.isDark ? '#2a1a12' : '#fffbeb')
        .attr('stroke', gUrl('brass-grad'))
        .attr('stroke-width', 2.0);

      lakshmiGlyph = g
        .append('text')
        .attr('x', 0)
        .attr('y', R * 0.11)
        .attr('text-anchor', 'middle')
        .attr('font-size', Math.max(22, Math.round(R * 0.36)))
        .attr('font-family', '"Noto Serif Devanagari", Georgia, serif')
        .attr('font-weight', '700')
        .attr('fill', gUrl('brass-grad'))
        .text('श्रीं');
    } else if (mode === 'ayyappa-jyothi') {
      // AYYAPPA MAKARA JYOTHI (18 Golden Pathinettam Padi Steps & Radiant Star Flame)
      const g = stage.append('g').attr('transform', `translate(${cx}, ${cy})`);
      const R = minDim * 0.43;

      ayyappaAura = g
        .append('circle')
        .attr('cy', -R * 0.36)
        .attr('r', R * 0.92)
        .attr('fill', gUrl('mandala-glow'));

      // Radiant Makara Jyothi star rays above the sanctum
      ayyappaStarRays = g
        .selectAll<SVGLineElement, number>('line.ayyappa-ray')
        .data(d3.range(16))
        .join('line')
        .attr('class', 'ayyappa-ray')
        .attr('stroke', (_, idx) => (idx % 2 === 0 ? '#fef08a' : palette.gold))
        .attr('stroke-width', (_, idx) => (idx % 2 === 0 ? 2 : 1.2))
        .attr('stroke-linecap', 'round');

      // 18 Golden Steps (Pathinettam Padi) ascending in sacred perspective
      const stepCount = 18;
      ayyappaSteps = g
        .selectAll<SVGRectElement, number>('rect.ayyappa-step')
        .data(d3.range(stepCount))
        .join('rect')
        .attr('class', 'ayyappa-step')
        .attr('x', (idx) => {
          const w = R * (1.76 - (idx / (stepCount - 1)) * 1.06);
          return -w / 2;
        })
        .attr('y', (idx) => R * 0.96 - idx * ((R * 0.92) / stepCount))
        .attr('width', (idx) => R * (1.76 - (idx / (stepCount - 1)) * 1.06))
        .attr('height', Math.max(3, (R * 0.92) / stepCount - 1.5))
        .attr('rx', 1.5)
        .attr('fill', gUrl('brass-grad'))
        .attr('stroke', palette.isDark ? '#fef08a' : '#7c2d12')
        .attr('stroke-width', 0.6);

      // Makara Jyothi Flame crowning the 18 steps
      ayyappaFlame = g
        .append('path')
        .attr('fill', gUrl('diya-flame-grad'))
        .attr('stroke', '#fef08a')
        .attr('stroke-width', 1.2);

      ayyappaJyothiCore = g
        .append('circle')
        .attr('cx', 0)
        .attr('cy', -R * 0.42)
        .attr('r', R * 0.14)
        .attr('fill', '#fef9c3')
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.8);
    } else {
      // PRANA WAVEFORM MODE
      const padX = 20;
      const samplePts = 96;
      xWaveScale = d3.scaleLinear().domain([0, samplePts - 1]).range([padX, width - padX]);

      stage
        .selectAll('line.wave-grid')
        .data([cy - height * 0.26, cy, cy + height * 0.26])
        .join('line')
        .attr('class', 'wave-grid')
        .attr('x1', padX)
        .attr('x2', width - padX)
        .attr('y1', (d) => d)
        .attr('y2', (d) => d)
        .attr('stroke', palette.border)
        .attr('stroke-width', (_, i) => (i === 1 ? 1 : 0.75))
        .attr('stroke-dasharray', (_, i) => (i === 1 ? 'none' : '3 5'))
        .attr('opacity', 0.75);

      waveAreaPrimary = stage.append('path').attr('fill', gUrl('wave-grad'));
      waveStrokeHarmonic = stage
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', palette.secondary)
        .attr('stroke-width', 1.3)
        .attr('stroke-opacity', 0.6);
      waveStrokePrimary = stage
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', palette.accent)
        .attr('stroke-width', 2.2)
        .attr('stroke-linecap', 'round');

      const nodeStepIndices = d3.range(0, samplePts, 8);
      waveNodes = stage
        .selectAll<SVGCircleElement, number>('circle.wave-node')
        .data(nodeStepIndices)
        .join('circle')
        .attr('class', 'wave-node cursor-pointer')
        .attr('cx', (d) => xWaveScale!(d))
        .attr('r', 3)
        .attr('fill', palette.accent)
        .on('mouseenter', function (_event, idx) {
          d3.select(this).transition().duration(120).attr('r', 5.5);
          const sampleIdx = Math.min(255, Math.floor((idx / samplePts) * 256));
          const dev = Math.abs((timeBuf[sampleIdx] - 128) / 128);
          setHoverInfo({
            label: `Phase ${Math.round((idx / samplePts) * 360)}°`,
            freqHz: Math.max(60, Math.round(latestPropsRef.current.bpm * 3.5)),
            levelPct: Math.min(100, Math.round(dev * 180)),
          });
        })
        .on('mouseleave', function () {
          d3.select(this).transition().duration(150).attr('r', 3);
          setHoverInfo(null);
        });
    }

    let rafId = 0;
    let phase = 0;
    let frameCount = 0;
    let lastFrameMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    let smoothBass = 0;
    let smoothMid = 0;
    let smoothTreble = 0;
    let smoothRms = 0;

    // Real-time 136.1 Hz Cosmic Om harmonic envelope trackers (A: 136.1 Hz, U: 272.2 Hz, M: 408.3/544.4 Hz)
    let smoothOmFund = 0;
    let smoothOmH2 = 0;
    let smoothOmH3 = 0;
    let smoothOmRes = 0;
    let omCyclePhase = 0;

    // Silky spring-damped lotus bloom envelope (0.18 bud -> 1.0 full sacred bloom on play)
    let bloomProgress = reducedMotion ? 1 : 0.18;
    let bloomBreath = 0;
    let bloomBreathVel = 0;
    let outerUnfoldState = reducedMotion ? 0.94 : 0.18;
    let midUnfoldState = reducedMotion ? 0.92 : 0.14;
    let innerUnfoldState = reducedMotion ? 0.9 : 0.1;

    // Continuously integrated rotation angles (zero backward-jitter when audio RMS changes)
    let lotusOuterDeg = 0;
    let lotusMidDeg = 15;
    let lotusInnerDeg = 22.5;
    let ambientLotusOuterDeg = 0;
    let ambientLotusMidDeg = 15;
    let ambientLotusInnerDeg = 22.5;
    let omOuterDeg = 0;
    let omInnerDeg = 0;
    let mandalaOuterDeg = 0;
    let mandalaInnerDeg = 0;
    let yantraOuterDeg = 0;
    let yantraInnerDeg = 0;

    // Per-petal temporally smoothed FFT energy bins (32 slots) for silken individual petal motion
    const smoothPetalBins = new Float32Array(32);

    const waveAreaGen = d3
      .area<number>()
      .x((_, i) => (xWaveScale ? xWaveScale(i) : 0))
      .y0(cy)
      .y1((d) => d)
      .curve(d3.curveCatmullRom);

    const waveLineGen = d3
      .line<number>()
      .x((_, i) => (xWaveScale ? xWaveScale(i) : 0))
      .y((d) => d)
      .curve(d3.curveCatmullRom);

    const sideXScale = d3.scaleLinear().domain([0, sideRibbonPts - 1]).range([18, width - 18]);
    const sideRibbonLineGen = d3
      .line<number>()
      .x((_, i) => sideXScale(i))
      .y((d) => d)
      .curve(d3.curveCatmullRom);

    let colorHueDeg = 0;

    const renderFrame = (nowMs?: number) => {
      const currentMs =
        typeof nowMs === 'number'
          ? nowMs
          : typeof performance !== 'undefined'
            ? performance.now()
            : Date.now();
      const dt = Math.max(0.001, Math.min(0.05, (currentMs - lastFrameMs) / 1000));
      lastFrameMs = currentMs;
      const dt60 = dt * 60; // 1.0 at 60fps, seamlessly scales across 60/90/120/144Hz

      const cfg = latestPropsRef.current;
      const metrics = sacredSoundEngine.sampleAudio(freqBuf, timeBuf);
      const syntheticActive = !metrics.active && cfg.isPlaying;
      const isLive = metrics.active || syntheticActive;
      const intensityScale = isBackdrop
        ? 0.52 + (Math.max(15, Math.min(100, cfg.intensity)) / 100) * 1.05
        : 1;
      const gainMul = (cfg.vivid ? 1.25 : 0.78) * cfg.amplitudeMultiplier * intensityScale;
      const tempoSpeed = (cfg.bpm / 80) * 0.018 * cfg.speedMultiplier;
      phase +=
        (reducedMotion
          ? 0.002 * Math.min(1, cfg.speedMultiplier)
          : isLive
            ? tempoSpeed
            : 0.007 * cfg.speedMultiplier) * dt60;

      if (isBackdrop && backdropRef.current) {
        const clampedIntensity = Math.max(15, Math.min(100, cfg.intensity));
        const targetOpacity = cfg.palette.isDark
          ? 0.12 + (clampedIntensity / 100) * 0.48
          : 0.08 + (clampedIntensity / 100) * 0.44;
        backdropRef.current.style.opacity = targetOpacity.toFixed(3);

        const speedNorm = Math.max(0, Math.min(100, cfg.colorTransitionSpeed)) / 100;
        if (!reducedMotion && speedNorm > 0) {
          colorHueDeg = (colorHueDeg + speedNorm * 0.65 * dt60) % 360;
        } else if (colorHueDeg > 0.15) {
          colorHueDeg *= Math.pow(0.92, dt60);
        } else {
          colorHueDeg = 0;
        }
        backdropRef.current.style.filter =
          colorHueDeg > 0.15 ? `hue-rotate(${colorHueDeg.toFixed(1)}deg)` : 'none';
      }

      const synthBass = syntheticActive
        ? (0.32 + Math.abs(Math.sin(phase * 1.9)) * 0.38) * cfg.amplitudeMultiplier
        : 0;
      const synthMid = syntheticActive
        ? (0.28 + Math.abs(Math.sin(phase * 2.7 + 1.1)) * 0.36) * cfg.amplitudeMultiplier
        : 0;
      const synthTreble = syntheticActive
        ? (0.22 + Math.abs(Math.cos(phase * 3.5 + 0.6)) * 0.32) * cfg.amplitudeMultiplier
        : 0;
      const synthRms = syntheticActive ? (synthBass + synthMid + synthTreble) / 3 : 0;

      if (syntheticActive) {
        for (let i = 0; i < freqBuf.length; i += 1) {
          const wave =
            0.35 +
            0.35 * Math.sin(phase * 2.4 + i * 0.22) +
            0.2 * Math.cos(phase * 4.1 - i * 0.14);
          freqBuf[i] = Math.max(0, Math.min(255, Math.round(wave * 175 * cfg.amplitudeMultiplier)));
        }
        for (let i = 0; i < timeBuf.length; i += 1) {
          const w =
            Math.sin((i / timeBuf.length) * Math.PI * 6 + phase * 3.1) * 0.42 +
            Math.sin((i / timeBuf.length) * Math.PI * 11 - phase * 1.9) * 0.18;
          timeBuf[i] = Math.max(0, Math.min(255, Math.round(128 + w * 86 * cfg.amplitudeMultiplier)));
        }
      }

      const rawBass = metrics.active ? Math.min(1, metrics.bass * gainMul) : Math.min(1, synthBass);
      const rawMid = metrics.active ? Math.min(1, metrics.mid * gainMul) : Math.min(1, synthMid);
      const rawTreble = metrics.active ? Math.min(1, metrics.treble * gainMul) : Math.min(1, synthTreble);
      const rawRms = metrics.active ? Math.min(1, metrics.rms * gainMul) : Math.min(1, synthRms);

      // 136.1 Hz Cosmic Om harmonic extraction (A: 136.1 Hz, U: 272.2 Hz, M: 408.3/544.4 Hz)
      const isOmFocusedPreset = cfg.preset === 'om' || cfg.preset === 'tanpura' || cfg.preset === 'shruti-box';
      const synthOmFund = syntheticActive
        ? Math.min(1, (0.42 + 0.36 * Math.sin(phase * 0.72) + 0.14 * Math.sin(phase * 1.44)) * cfg.amplitudeMultiplier)
        : 0;
      const synthOmH2 = syntheticActive
        ? Math.min(1, (0.34 + 0.34 * Math.sin(phase * 0.72 - 0.85)) * cfg.amplitudeMultiplier)
        : 0;
      const synthOmH3 = syntheticActive
        ? Math.min(1, (0.28 + 0.32 * Math.sin(phase * 0.72 - 1.65)) * cfg.amplitudeMultiplier)
        : 0;

      const rawOmFund = metrics.active ? Math.min(1, metrics.omFundamental * gainMul * 1.08) : synthOmFund;
      const rawOmH2 = metrics.active ? Math.min(1, metrics.omHarmonic2 * gainMul * 1.12) : synthOmH2;
      const rawOmH3 = metrics.active ? Math.min(1, metrics.omHarmonic3 * gainMul * 1.16) : synthOmH3;
      const rawOmRes = metrics.active
        ? Math.min(1, metrics.omResonance * gainMul * 1.1)
        : Math.min(1, synthOmFund * 0.5 + synthOmH2 * 0.3 + synthOmH3 * 0.2);

      // Frame-rate-independent asymmetric smoothing (responsive rise, silken unhurried decay)
      const baseAlpha = Math.max(0.05, Math.min(0.65, cfg.energySmoothing));
      const riseAlpha = 1 - Math.pow(1 - baseAlpha, dt60);
      const fallAlpha = 1 - Math.pow(1 - baseAlpha * 0.42, dt60);
      const omRiseAlpha = 1 - Math.pow(1 - Math.min(0.24, baseAlpha * 0.85), dt60);
      const omFallAlpha = 1 - Math.pow(1 - baseAlpha * 0.28, dt60);

      smoothBass += (rawBass - smoothBass) * (rawBass > smoothBass ? riseAlpha : fallAlpha);
      smoothMid += (rawMid - smoothMid) * (rawMid > smoothMid ? riseAlpha : fallAlpha);
      smoothTreble += (rawTreble - smoothTreble) * (rawTreble > smoothTreble ? riseAlpha : fallAlpha);
      smoothRms += (rawRms - smoothRms) * (rawRms > smoothRms ? riseAlpha : fallAlpha);

      smoothOmFund += (rawOmFund - smoothOmFund) * (rawOmFund > smoothOmFund ? omRiseAlpha : omFallAlpha);
      smoothOmH2 += (rawOmH2 - smoothOmH2) * (rawOmH2 > smoothOmH2 ? omRiseAlpha : omFallAlpha);
      smoothOmH3 += (rawOmH3 - smoothOmH3) * (rawOmH3 > smoothOmH3 ? omRiseAlpha : omFallAlpha);
      smoothOmRes += (rawOmRes - smoothOmRes) * (rawOmRes > smoothOmRes ? omRiseAlpha : omFallAlpha);

      // Phase-lock lotus breath cadence gently to the live Om chant fundamental ratio (136.1 Hz anchor)
      const omHarmonicRatio =
        metrics.active && metrics.dominantHz > 55
          ? Math.max(0.75, Math.min(1.45, metrics.dominantHz / 136.1))
          : 1;
      const omBreathRate = reducedMotion
        ? 0.08
        : isLive
          ? (0.62 + smoothOmRes * 0.52) * Math.sqrt(omHarmonicRatio) * Math.max(0.5, cfg.speedMultiplier)
          : 0.32 * Math.max(0.5, cfg.speedMultiplier);
      omCyclePhase += omBreathRate * dt;

      const bassE = smoothBass;
      const midE = smoothMid;
      const trebleE = smoothTreble;
      const rmsE = smoothRms;

      // Update per-petal silky smoothed FFT energy array
      const petalRise = 1 - Math.pow(1 - 0.18, dt60);
      const petalFall = 1 - Math.pow(1 - 0.065, dt60);
      for (let p = 0; p < smoothPetalBins.length; p += 1) {
        const bin = Math.min(72, Math.floor((p / smoothPetalBins.length) * 58) + 1);
        const target = isLive ? Math.min(1.15, (freqBuf[bin] / 255) * gainMul) : 0;
        const curr = smoothPetalBins[p];
        smoothPetalBins[p] = curr + (target - curr) * (target > curr ? petalRise : petalFall);
      }

      // Smooth Lotus Bloom unfolding progress (0.18 bud -> 1.0 full bloom synchronized to Om harmonics)
      if (reducedMotion) {
        bloomProgress = 1;
        bloomBreath = isLive ? Math.max(rmsE, smoothOmRes) * 0.08 : 0;
        outerUnfoldState = 0.94;
        midUnfoldState = 0.9;
        innerUnfoldState = 0.86;
      } else {
        const bloomTarget = isLive ? 1 : 0.48;
        const bloomRate = isLive ? 1.15 : 0.65; // unhurried ~1.6s organic lotus unfurl
        bloomProgress += (bloomTarget - bloomProgress) * (1 - Math.exp(-bloomRate * dt));

        // Critically damped spring for silken Om-synchronized lotus breath
        const omWaveBreath = Math.sin(omCyclePhase * 1.15) * (isLive ? 0.032 + smoothOmRes * 0.045 : 0.018);
        const targetBreath = isLive
          ? smoothOmFund * 0.1 + smoothOmH2 * 0.07 + bassE * 0.05 + omWaveBreath
          : omWaveBreath;
        const stiffness = 14.5;
        const damping = 8.2; // softly overdamped -> zero mechanical bounce, pure botanical silk
        const accel = (targetBreath - bloomBreath) * stiffness - bloomBreathVel * damping;
        bloomBreathVel += accel * dt;
        bloomBreath += bloomBreathVel * dt;

        // Cascading 3-tier botanical unfolding targets driven by A (136.1 Hz) -> U (272.2 Hz) -> M (408.3 Hz)
        const baseBloomCurve = smootherStep(0.14, 1, bloomProgress);
        const outerTarget = isLive
          ? Math.min(1.14, 0.34 + baseBloomCurve * 0.56 + smoothOmFund * 0.24 + Math.sin(omCyclePhase) * 0.045)
          : 0.34 + Math.sin(omCyclePhase * 0.85) * 0.06;
        const midTarget = isLive
          ? Math.min(1.12, 0.22 + smootherStep(0.24, 1, bloomProgress) * 0.62 + smoothOmH2 * 0.28 + Math.sin(omCyclePhase - 0.55) * 0.05)
          : 0.26 + Math.sin(omCyclePhase * 0.85 - 0.5) * 0.055;
        const innerTarget = isLive
          ? Math.min(1.1, 0.14 + smootherStep(0.36, 1, bloomProgress) * 0.66 + smoothOmH3 * 0.3 + smoothOmRes * 0.12 + Math.sin(omCyclePhase - 1.05) * 0.055)
          : 0.18 + Math.sin(omCyclePhase * 0.85 - 1.0) * 0.045;

        outerUnfoldState += (outerTarget - outerUnfoldState) * (1 - Math.exp(-2.6 * dt));
        midUnfoldState += (midTarget - midUnfoldState) * (1 - Math.exp(-2.15 * dt));
        innerUnfoldState += (innerTarget - innerUnfoldState) * (1 - Math.exp(-1.85 * dt));
      }

      // Smooth quintic ease curve for petal opening
      const easedBloom = smootherStep(0, 1, Math.max(0, Math.min(1, bloomProgress)));

      // Update organic 3-tier full-page Lotus Bloom & Om harmonic rings behind every playing audio preset
      if (
        ambientLotusOuterGroup &&
        ambientLotusMidGroup &&
        ambientLotusInnerGroup &&
        ambientLotusOuterPetals &&
        ambientLotusOuterVeins &&
        ambientLotusMidPetals &&
        ambientLotusMidVeins &&
        ambientLotusInnerPetals &&
        ambientLotusInnerVeins
      ) {
        const ambientR = minDim * 0.47;
        const speedFactor = Math.max(0.4, Math.min(1.5, cfg.speedMultiplier));
        if (!reducedMotion) {
          ambientLotusOuterDeg =
            (ambientLotusOuterDeg + (2.4 + smoothOmFund * 4.2 + rmsE * 2.4) * speedFactor * dt) % 360;
          ambientLotusMidDeg =
            (ambientLotusMidDeg - (3.2 + smoothOmH2 * 5.0 + midE * 2.8) * speedFactor * dt + 360) % 360;
          ambientLotusInnerDeg =
            (ambientLotusInnerDeg + (4.0 + smoothOmH3 * 5.8 + trebleE * 3.0) * speedFactor * dt) % 360;
        }

        // Gently lift backdrop lotus presence when Om chant resonance blooms
        if (ambientLotusRoot) {
          const isLotusForeground = mode === 'lakshmi-lotus' || mode === 'mandala';
          const baseAlpha = isLotusForeground ? 0.4 : isOmFocusedPreset ? 0.86 : 0.74;
          const liveAlpha = Math.min(0.96, baseAlpha + smoothOmRes * 0.16);
          ambientLotusRoot.attr('opacity', liveAlpha.toFixed(3));
        }

        const outerBloomScale = 0.84 + smootherStep(0, 1, outerUnfoldState) * 0.16 + bloomBreath * 0.5;
        const midBloomScale = 0.82 + smootherStep(0, 1, midUnfoldState) * 0.18 + bloomBreath * 0.58;
        const innerBloomScale = 0.8 + smootherStep(0, 1, innerUnfoldState) * 0.2 + bloomBreath * 0.65;

        ambientLotusOuterGroup.attr(
          'transform',
          `rotate(${ambientLotusOuterDeg.toFixed(2)}) scale(${outerBloomScale.toFixed(4)})`
        );
        ambientLotusMidGroup.attr(
          'transform',
          `rotate(${ambientLotusMidDeg.toFixed(2)}) scale(${midBloomScale.toFixed(4)})`
        );
        ambientLotusInnerGroup.attr(
          'transform',
          `rotate(${ambientLotusInnerDeg.toFixed(2)}) scale(${innerBloomScale.toFixed(4)})`
        );

        const GOLDEN_ANGLE = 2.399963229728653;

        // Tier 1: Outer Calyx — organic cubic-Bézier unfolding synced to 136.1 Hz Om fundamental ('A')
        const outerPaths: string[] = new Array(12);
        const outerVeinPaths: string[] = new Array(12);
        const outerRots: string[] = new Array(12);
        for (let idx = 0; idx < 12; idx += 1) {
          const baseDeg = (idx / 12) * 360;
          const pE = smoothPetalBins[(idx * 2) % smoothPetalBins.length];
          const phylloWave = reducedMotion ? 0 : Math.sin(omCyclePhase * 1.15 + idx * GOLDEN_ANGLE);
          const localUnfold = outerUnfoldState + phylloWave * 0.055 + pE * 0.08;
          const curlSway = reducedMotion ? 0 : Math.sin(omCyclePhase * 0.92 + idx * 0.85) * (0.35 + smoothOmFund * 0.55);
          const harmonicLift = smoothOmFund * 0.22 + pE * 0.12;
          const params = {
            innerR: ambientR * 0.19,
            outerR: ambientR * 1.05,
            maxHalfWidth: ambientR * 0.24,
            unfold: localUnfold,
            curlSway,
            harmonicLift,
          };
          outerPaths[idx] = buildOrganicLotusPetalPath(params);
          outerVeinPaths[idx] = buildOrganicLotusVeinPath(params);
          const swayDeg = reducedMotion ? 0 : curlSway * 2.1;
          outerRots[idx] = `rotate(${(baseDeg + swayDeg).toFixed(2)})`;
        }
        ambientLotusOuterPetals
          .attr('d', (idx) => outerPaths[idx])
          .attr('transform', (idx) => outerRots[idx])
          .attr('stroke-opacity', (idx) => {
            const pE = smoothPetalBins[(idx * 2) % smoothPetalBins.length];
            const base = palette.isDark ? 0.28 : 0.2;
            return Math.min(0.75, base + smoothOmFund * 0.28 + pE * 0.15).toFixed(3);
          });
        ambientLotusOuterVeins
          .attr('d', (idx) => outerVeinPaths[idx])
          .attr('transform', (idx) => outerRots[idx])
          .attr('stroke-opacity', (0.14 + outerUnfoldState * 0.16 + smoothOmFund * 0.18).toFixed(3));

        // Tier 2: Mid Silken Corolla — organic unfolding synced to 272.2 Hz 2nd harmonic ('U')
        const midPaths: string[] = new Array(12);
        const midVeinPaths: string[] = new Array(12);
        const midRots: string[] = new Array(12);
        for (let idx = 0; idx < 12; idx += 1) {
          const baseDeg = (idx / 12) * 360 + 15;
          const pE = smoothPetalBins[(idx * 2 + 5) % smoothPetalBins.length];
          const phylloWave = reducedMotion ? 0 : Math.cos(omCyclePhase * 1.32 - idx * GOLDEN_ANGLE);
          const localUnfold = midUnfoldState + phylloWave * 0.06 + pE * 0.09;
          const curlSway = reducedMotion ? 0 : Math.cos(omCyclePhase * 1.08 - idx * 0.9) * (0.38 + smoothOmH2 * 0.58);
          const harmonicLift = smoothOmH2 * 0.24 + pE * 0.11;
          const params = {
            innerR: ambientR * 0.16,
            outerR: ambientR * 0.86,
            maxHalfWidth: ambientR * 0.21,
            unfold: localUnfold,
            curlSway,
            harmonicLift,
          };
          midPaths[idx] = buildOrganicLotusPetalPath(params);
          midVeinPaths[idx] = buildOrganicLotusVeinPath(params);
          const swayDeg = reducedMotion ? 0 : curlSway * 2.4;
          midRots[idx] = `rotate(${(baseDeg + swayDeg).toFixed(2)})`;
        }
        ambientLotusMidPetals
          .attr('d', (idx) => midPaths[idx])
          .attr('transform', (idx) => midRots[idx])
          .attr('fill-opacity', (idx) => {
            const pE = smoothPetalBins[(idx * 2 + 5) % smoothPetalBins.length];
            const base = palette.isDark ? 0.22 : 0.15;
            return Math.min(0.62, base + midUnfoldState * 0.14 + smoothOmH2 * 0.18 + pE * 0.1).toFixed(3);
          });
        ambientLotusMidVeins
          .attr('d', (idx) => midVeinPaths[idx])
          .attr('transform', (idx) => midRots[idx])
          .attr('stroke-opacity', (0.12 + midUnfoldState * 0.16 + smoothOmH2 * 0.2).toFixed(3));

        // Tier 3: Inner Golden Heart — organic unfolding synced to 408.3 / 544.4 Hz 3rd/4th harmonics ('M')
        const innerPaths: string[] = new Array(8);
        const innerVeinPaths: string[] = new Array(8);
        const innerRots: string[] = new Array(8);
        for (let idx = 0; idx < 8; idx += 1) {
          const baseDeg = (idx / 8) * 360 + 22.5;
          const pE = smoothPetalBins[(idx * 3 + 4) % smoothPetalBins.length];
          const phylloWave = reducedMotion ? 0 : Math.sin(omCyclePhase * 1.52 + idx * GOLDEN_ANGLE);
          const localUnfold = innerUnfoldState + phylloWave * 0.065 + pE * 0.1;
          const curlSway = reducedMotion ? 0 : Math.sin(omCyclePhase * 1.24 + idx * 1.15) * (0.4 + smoothOmH3 * 0.6);
          const harmonicLift = smoothOmH3 * 0.26 + smoothOmRes * 0.08 + pE * 0.1;
          const params = {
            innerR: ambientR * 0.12,
            outerR: ambientR * 0.64,
            maxHalfWidth: ambientR * 0.18,
            unfold: localUnfold,
            curlSway,
            harmonicLift,
          };
          innerPaths[idx] = buildOrganicLotusPetalPath(params);
          innerVeinPaths[idx] = buildOrganicLotusVeinPath(params);
          const swayDeg = reducedMotion ? 0 : curlSway * 2.6;
          innerRots[idx] = `rotate(${(baseDeg + swayDeg).toFixed(2)})`;
        }
        ambientLotusInnerPetals
          .attr('d', (idx) => innerPaths[idx])
          .attr('transform', (idx) => innerRots[idx])
          .attr('stroke-opacity', (0.22 + innerUnfoldState * 0.2 + smoothOmH3 * 0.28).toFixed(3));
        ambientLotusInnerVeins
          .attr('d', (idx) => innerVeinPaths[idx])
          .attr('transform', (idx) => innerRots[idx])
          .attr('stroke-opacity', (0.14 + innerUnfoldState * 0.16 + smoothOmH3 * 0.22).toFixed(3));

        // 3 Concentric Pranava Om standing-wave rings expanding organically with A-U-M harmonics
        if (ambientOmRings) {
          const omEnergies = [smoothOmFund, smoothOmH2, smoothOmH3];
          ambientOmRings
            .attr('r', (idx) => {
              const wave = reducedMotion ? 0 : Math.sin(omCyclePhase * (1.1 + idx * 0.35) - idx * 0.9);
              const e = omEnergies[idx] ?? smoothOmRes;
              const baseR = ambientR * (0.56 + idx * 0.23);
              return (baseR + e * ambientR * (0.14 + idx * 0.04) + wave * 6.5).toFixed(1);
            })
            .attr('stroke-opacity', (idx) => {
              const e = omEnergies[idx] ?? smoothOmRes;
              const base = palette.isDark ? 0.14 : 0.1;
              return Math.min(0.65, base + e * 0.36 + smoothOmRes * 0.12).toFixed(3);
            })
            .attr('stroke-width', (idx) => {
              const e = omEnergies[idx] ?? smoothOmRes;
              return (0.75 + e * 1.35).toFixed(2);
            });
        }

        // 24 Golden Stamen Anthers gently radiating outward as the inner lotus heart parts
        if (ambientLotusStamens) {
          const stamenReveal = smootherStep(0.18, 0.95, innerUnfoldState);
          const stamenOrbitDeg = (ambientLotusInnerDeg * 0.55 * Math.PI) / 180;
          ambientLotusStamens
            .attr('cx', (idx) => {
              const a = (idx / 24) * Math.PI * 2 + (reducedMotion ? 0 : stamenOrbitDeg);
              const ringR =
                ambientR * (0.14 + stamenReveal * 0.11 + smoothOmRes * 0.045) +
                (idx % 2 === 0 ? 5 : -2) * stamenReveal;
              return (Math.cos(a) * ringR).toFixed(1);
            })
            .attr('cy', (idx) => {
              const a = (idx / 24) * Math.PI * 2 + (reducedMotion ? 0 : stamenOrbitDeg);
              const ringR =
                ambientR * (0.14 + stamenReveal * 0.11 + smoothOmRes * 0.045) +
                (idx % 2 === 0 ? 5 : -2) * stamenReveal;
              return (Math.sin(a) * ringR).toFixed(1);
            })
            .attr('r', (idx) => (1.2 + stamenReveal * 1.15 + smoothOmH3 * 1.2 + (idx % 2) * 0.45).toFixed(2))
            .attr('fill-opacity', (0.12 + stamenReveal * 0.42 + smoothOmRes * 0.34).toFixed(3));
        }

        ambientLotusHalo
          ?.attr('r', (ambientR * (0.9 + outerUnfoldState * 0.18 + smoothOmRes * 0.14 + bloomBreath * 0.95)).toFixed(1))
          .attr('fill-opacity', (0.26 + easedBloom * 0.2 + smoothOmRes * 0.22).toFixed(3));
      }

      frameCount += 1;
      if (!isBackdrop && frameCount % 6 === 0) {
        setEnergySnapshot({ bass: bassE, mid: midE, treble: trebleE });
      }

      if (mode === 'mandala' && outerPetalPath && innerPetalPath && spokeLines && petalDots) {
        const outerRadii: number[] = [];
        const innerRadii: number[] = [];
        const petalCoords: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
        const bloomMul = 0.68 + easedBloom * 0.32;

        for (let i = 0; i < petalCount; i += 1) {
          const angle = (i / petalCount) * Math.PI * 2 - Math.PI / 2;
          const symIdx = i <= petalCount / 2 ? i : petalCount - i;
          const smoothSlot = Math.min(
            smoothPetalBins.length - 1,
            Math.floor((symIdx / Math.max(1, petalCount / 2)) * (smoothPetalBins.length - 1))
          );
          const silkyEnergy = smoothPetalBins[smoothSlot];
          const breath =
            Math.sin(phase * 1.15 + i * 0.62) * (isLive ? 4.2 : 2.4) +
            Math.cos(phase * 0.72 - i * 0.35) * (isLive ? 2.4 : 1.3);

          const outerR = Math.min(
            maxRadius * 1.06,
            (baseRadius + breath + silkyEnergy * (maxRadius - baseRadius) * 1.08 + bloomBreath * baseRadius * 0.45) *
              bloomMul
          );
          const innerR = Math.max(
            baseRadius * 0.54,
            (baseRadius * 0.78 +
              Math.cos(phase * 1.45 - i * 0.75) * 2.8 +
              silkyEnergy * (maxRadius - baseRadius) * 0.52) *
              bloomMul
          );

          outerRadii.push(outerR);
          innerRadii.push(innerR);
          petalCoords.push({
            x1: Math.cos(angle) * (baseRadius * 0.58 * bloomMul),
            y1: Math.sin(angle) * (baseRadius * 0.58 * bloomMul),
            x2: Math.cos(angle) * outerR,
            y2: Math.sin(angle) * outerR,
          });
        }

        outerPetalPath.attr('d', radialLineGen(outerRadii) || '');
        innerPetalPath.attr('d', radialLineGen(innerRadii) || '');

        if (mandalaGroup && !reducedMotion) {
          mandalaOuterDeg = (mandalaOuterDeg + (6.5 + rmsE * 8.5) * cfg.speedMultiplier * dt) % 360;
          mandalaInnerDeg =
            (mandalaInnerDeg - (4.8 + midE * 6.5) * cfg.speedMultiplier * dt + 360) % 360;
          outerPetalPath.attr('transform', `rotate(${mandalaOuterDeg.toFixed(2)})`);
          innerPetalPath.attr('transform', `rotate(${mandalaInnerDeg.toFixed(2)})`);
        }

        spokeLines
          .attr('x1', (i) => petalCoords[i].x1)
          .attr('y1', (i) => petalCoords[i].y1)
          .attr('x2', (i) => petalCoords[i].x2)
          .attr('y2', (i) => petalCoords[i].y2)
          .attr('stroke-opacity', (i) => {
            const symIdx = i <= petalCount / 2 ? i : petalCount - i;
            const smoothSlot = Math.min(
              smoothPetalBins.length - 1,
              Math.floor((symIdx / Math.max(1, petalCount / 2)) * (smoothPetalBins.length - 1))
            );
            return isLive ? 0.24 + Math.min(0.68, smoothPetalBins[smoothSlot] * 0.62) : 0.22;
          });

        petalDots.attr('cx', (i) => petalCoords[i].x2).attr('cy', (i) => petalCoords[i].y2);

        const pulseScale = 1 + bloomBreath * 1.15;
        centerRing?.attr('r', baseRadius * 0.54 * pulseScale);
        centerAura?.attr('r', maxRadius * (0.9 + easedBloom * 0.08 + bloomBreath * 1.25));
        centerGlyph?.attr('transform', `scale(${(0.96 + bloomBreath * 0.65).toFixed(3)})`);

        if (sideWaveTop && sideWaveBottom) {
          const topPts: number[] = [];
          const botPts: number[] = [];
          for (let i = 0; i < sideRibbonPts; i += 1) {
            const normX = i / (sideRibbonPts - 1);
            const env = Math.sin(normX * Math.PI);
            const tIdx = Math.min(255, Math.floor(normX * 255));
            const liveDev = isLive ? ((timeBuf[tIdx] - 128) / 128) * gainMul : 0;
            const idleWave = Math.sin(normX * Math.PI * 4 + phase * 1.7) * 0.12;
            const amp = (liveDev * 44 + idleWave * 16) * env;
            topPts.push(cy - amp);
            botPts.push(cy + amp * 0.72);
          }
          sideWaveTop.attr('d', sideRibbonLineGen(topPts) || '');
          sideWaveBottom.attr('d', sideRibbonLineGen(botPts) || '');
        }
      } else if (
        mode === 'sriyantra' &&
        yantraOuterLotus &&
        yantraInnerLotus &&
        yantraShivaTris &&
        yantraShaktiTris &&
        yantraBindu
      ) {
        const outerScale = 0.76 + easedBloom * 0.24 + bloomBreath * 0.75 + trebleE * 0.06;
        const innerScale = 0.74 + easedBloom * 0.26 + bloomBreath * 0.85 + midE * 0.06;
        if (!reducedMotion) {
          yantraOuterDeg = (yantraOuterDeg + (5.2 + rmsE * 6.0) * cfg.speedMultiplier * dt) % 360;
          yantraInnerDeg = (yantraInnerDeg - (7.4 + midE * 7.2) * cfg.speedMultiplier * dt + 360) % 360;
        }

        yantraOuterLotus.attr(
          'transform',
          `rotate(${yantraOuterDeg.toFixed(2)}) scale(${outerScale.toFixed(4)})`
        );
        yantraInnerLotus.attr(
          'transform',
          `rotate(${yantraInnerDeg.toFixed(2)}) scale(${innerScale.toFixed(4)})`
        );

        yantraShivaTris
          .attr('transform', (_, idx) => {
            const s = 1 + (isLive ? bassE * (0.1 + idx * 0.025) : Math.sin(phase + idx) * 0.02);
            return `scale(${s.toFixed(3)})`;
          })
          .attr('stroke-opacity', (_, idx) => 0.55 + (isLive ? bassE * 0.42 : 0.18) - idx * 0.04);

        yantraShaktiTris
          .attr('transform', (_, idx) => {
            const s = 1 + (isLive ? midE * (0.12 + idx * 0.022) : Math.cos(phase * 1.1 + idx) * 0.02);
            return `scale(${s.toFixed(3)})`;
          })
          .attr('stroke-opacity', () => 0.55 + (isLive ? midE * 0.42 : 0.2));

        yantraBindu.attr('r', 4.5 + (isLive ? rmsE * 5.2 : Math.sin(phase * 2) * 0.8));
        yantraAura?.attr('r', minDim * (0.42 + easedBloom * 0.04 + bloomBreath * 0.65));
      } else if (
        mode === 'nataraja' &&
        natarajaRing &&
        natarajaFlames &&
        natarajaEmbers &&
        natarajaCoreGroup
      ) {
        const R = minDim * 0.39;
        const ringRot = reducedMotion ? 0 : (phase * 6.5) % 360;
        natarajaRing.attr('transform', `rotate(${ringRot.toFixed(2)})`);

        natarajaFlames.attr('d', (idx) => {
          const angle = (idx / 24) * Math.PI * 2;
          const bin = Math.min(72, idx * 3 + 1);
          const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
          const flicker = Math.sin(phase * 5.5 + idx * 1.4) * 3.5;
          const flameLen = 11 + (isLive ? e * 24 : 5) + flicker;
          const rBase = R * 0.94;
          const rTip = rBase + Math.max(7, flameLen);
          const halfSpread = 0.085;
          const xL = Math.cos(angle - halfSpread) * rBase;
          const yL = Math.sin(angle - halfSpread) * rBase;
          const xR = Math.cos(angle + halfSpread) * rBase;
          const yR = Math.sin(angle + halfSpread) * rBase;
          const bend = Math.sin(phase * 4.2 + idx) * 0.05;
          const xTip = Math.cos(angle + bend) * rTip;
          const yTip = Math.sin(angle + bend) * rTip;
          return `M ${xL.toFixed(1)} ${yL.toFixed(1)} Q ${xTip.toFixed(1)} ${yTip.toFixed(1)} ${xTip.toFixed(1)} ${yTip.toFixed(1)} Q ${((xTip + xR) / 2).toFixed(1)} ${((yTip + yR) / 2).toFixed(1)} ${xR.toFixed(1)} ${yR.toFixed(1)} Z`;
        });

        natarajaEmbers
          .attr('cx', (idx) => {
            const a = (idx / 16) * Math.PI * 2 + phase * 0.4;
            const orbit = R * 1.04 + ((phase * 18 + idx * 9) % 24) * (0.4 + trebleE * 0.8);
            return Math.cos(a) * orbit;
          })
          .attr('cy', (idx) => {
            const a = (idx / 16) * Math.PI * 2 + phase * 0.4;
            const orbit = R * 1.04 + ((phase * 18 + idx * 9) % 24) * (0.4 + trebleE * 0.8);
            return Math.sin(a) * orbit;
          })
          .attr('opacity', (idx) => {
            const cycle = ((phase * 18 + idx * 9) % 24) / 24;
            return (1 - cycle) * (isLive ? 0.9 : 0.4);
          });

        const coreScale = 1 + (isLive ? bassE * 0.14 : Math.sin(phase * 1.5) * 0.02);
        natarajaCoreGroup.attr('transform', `scale(${coreScale.toFixed(3)})`);
        natarajaAura?.attr('r', R * (1.15 + (isLive ? rmsE * 0.25 : 0.04)));
      } else if (
        mode === 'chakra' &&
        chakraOuterDisc &&
        chakraInnerStar &&
        chakraRays &&
        chakraCore
      ) {
        const R = minDim * 0.41;
        const speedMul = isLive ? 1 + rmsE * 1.8 : 0.45;
        const spinDeg = reducedMotion ? 0 : (phase * 28 * speedMul) % 360;
        const counterDeg = reducedMotion ? 0 : (-phase * 18 * speedMul) % 360;
        const discScale = 1 + (isLive ? bassE * 0.09 : 0);

        chakraOuterDisc.attr('transform', `rotate(${spinDeg.toFixed(2)}) scale(${discScale.toFixed(3)})`);
        chakraInnerStar.attr('transform', `rotate(${counterDeg.toFixed(2)})`);

        chakraRays
          .attr('x1', (idx) => Math.cos((idx / 32) * Math.PI * 2) * (R * 0.82))
          .attr('y1', (idx) => Math.sin((idx / 32) * Math.PI * 2) * (R * 0.82))
          .attr('x2', (idx) => {
            const bin = Math.min(72, idx * 2 + 1);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.92 + (isLive ? e * 24 : 5 + Math.sin(phase * 2 + idx) * 3);
            return Math.cos((idx / 32) * Math.PI * 2) * len;
          })
          .attr('y2', (idx) => {
            const bin = Math.min(72, idx * 2 + 1);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.92 + (isLive ? e * 24 : 5 + Math.sin(phase * 2 + idx) * 3);
            return Math.sin((idx / 32) * Math.PI * 2) * len;
          })
          .attr('stroke-opacity', (idx) => {
            const bin = Math.min(72, idx * 2 + 1);
            return isLive ? 0.35 + (freqBuf[bin] / 255) * 0.65 : 0.25;
          });

        chakraCore.attr('r', R * (0.23 + (isLive ? rmsE * 0.06 : 0.01)));
        chakraAura?.attr('r', R * (1.1 + (isLive ? rmsE * 0.22 : 0.04)));
      } else if (
        mode === 'diya' &&
        diyaFlameOuter &&
        diyaFlameInner &&
        diyaIncenseLeft &&
        diyaIncenseRight &&
        diyaSparks &&
        diyaRings
      ) {
        const diyaScale = isBackdrop ? Math.max(1.25, minDim / 270) : 1;
        const flameBaseY = height * 0.14;
        const sway = Math.sin(phase * 3.4) * (isLive ? 5 + trebleE * 8 : 3) * diyaScale;
        const flameH = (54 + (isLive ? bassE * 34 + midE * 18 : Math.sin(phase * 2.2) * 5)) * diyaScale;
        const flameW = (19 + (isLive ? rmsE * 9 : Math.cos(phase * 2) * 1.5)) * diyaScale;

        diyaFlameOuter.attr(
          'd',
          `M 0 ${flameBaseY - 4} C ${-flameW * 1.35} ${flameBaseY - flameH * 0.34}, ${-flameW * 0.72 + sway * 0.5} ${flameBaseY - flameH * 0.75}, ${sway.toFixed(1)} ${(flameBaseY - flameH).toFixed(1)} C ${flameW * 0.72 + sway * 0.5} ${flameBaseY - flameH * 0.75}, ${flameW * 1.35} ${flameBaseY - flameH * 0.34}, 0 ${flameBaseY - 4} Z`
        );

        const innerH = flameH * 0.56;
        const innerW = flameW * 0.52;
        diyaFlameInner.attr(
          'd',
          `M 0 ${flameBaseY - 6} C ${-innerW * 1.2} ${flameBaseY - innerH * 0.35}, ${-innerW * 0.6 + sway * 0.25} ${flameBaseY - innerH * 0.75}, ${(sway * 0.45).toFixed(1)} ${(flameBaseY - innerH).toFixed(1)} C ${innerW * 0.6 + sway * 0.25} ${flameBaseY - innerH * 0.75}, ${innerW * 1.2} ${flameBaseY - innerH * 0.35}, 0 ${flameBaseY - 6} Z`
        );

        diyaAura?.attr('r', minDim * (0.34 + (isLive ? rmsE * 0.22 : Math.sin(phase * 2) * 0.03)));

        diyaRings
          .attr('r', (idx) => (36 + idx * 24 + (isLive ? bassE * 14 + idx * 4 : Math.sin(phase + idx) * 3)) * diyaScale)
          .attr('stroke-opacity', (idx) => (isLive ? 0.36 - idx * 0.09 + trebleE * 0.2 : 0.18 - idx * 0.04));

        // Incense ribbons reacting to live audio waveform
        const buildIncense = (sign: number) => {
          const pts: string[] = [];
          for (let i = 0; i <= 14; i += 1) {
            const t = i / 14;
            const y = flameBaseY - 10 - t * (height * 0.58);
            const tIdx = Math.min(255, i * 16);
            const audioWave = isLive ? ((timeBuf[tIdx] - 128) / 128) * 18 * gainMul : 0;
            const x = sign * (46 + t * 52) + Math.sin(phase * 2.1 + t * 5.2 + sign) * (9 + t * 10) + audioWave * t;
            pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
          }
          return pts.join(' ');
        };
        diyaIncenseLeft.attr('d', buildIncense(-1));
        diyaIncenseRight.attr('d', buildIncense(1));

        diyaSparks
          .attr('cx', (idx) => {
            const p = ((phase * 0.55 + idx * 0.19) % 1);
            return Math.sin(phase * 2.5 + idx * 2.1) * (16 + p * 44);
          })
          .attr('cy', (idx) => {
            const p = ((phase * 0.55 + idx * 0.19) % 1);
            return flameBaseY - 22 - p * (height * 0.56);
          })
          .attr('opacity', (idx) => {
            const p = ((phase * 0.55 + idx * 0.19) % 1);
            return (1 - p) * (isLive ? 0.55 + trebleE * 0.45 : 0.32);
          });
      } else if (
        mode === 'spectrum' &&
        spectrumTopBars &&
        spectrumMirrorBars &&
        spectrumCaps &&
        yBarScale
      ) {
        const heights: number[] = [];
        for (let i = 0; i < barCount; i += 1) {
          const centerDist = Math.abs(i - (barCount - 1) / 2) / ((barCount - 1) / 2);
          const bin = Math.min(92, Math.floor(centerDist * 68) + 1);
          const liveVal = isLive ? Math.min(255, freqBuf[bin] * gainMul) : 0;
          const idleVal = 14 + Math.sin(phase * 1.8 + i * 0.35) * 9 * (1 - centerDist * 0.4);
          heights.push(yBarScale(isLive ? Math.max(liveVal, 8) : Math.max(4, idleVal)));
        }

        spectrumTopBars.attr('y', (i) => cy - heights[i]).attr('height', (i) => heights[i]);
        spectrumMirrorBars.attr('y', cy + 1).attr('height', (i) => heights[i] * 0.56);
        spectrumCaps.attr('cy', (i) => cy - heights[i] - 5).attr('opacity', (i) => (heights[i] > 10 ? 0.9 : 0.35));
      } else if (
        mode === 'waveform' &&
        waveAreaPrimary &&
        waveStrokePrimary &&
        waveStrokeHarmonic &&
        waveNodes
      ) {
        const samplePts = 96;
        const primaryY: number[] = [];
        const harmonicY: number[] = [];
        const maxAmp = height * 0.37;

        for (let i = 0; i < samplePts; i += 1) {
          const normX = i / (samplePts - 1);
          const windowEnv = Math.pow(Math.sin(normX * Math.PI), 0.7);
          const tIdx = Math.min(255, Math.floor(normX * 255));
          const liveVal = isLive ? ((timeBuf[tIdx] - 128) / 128) * gainMul : 0;
          const idleVal =
            Math.sin(normX * Math.PI * 5 + phase * 1.9) * 0.14 +
            Math.sin(normX * Math.PI * 9 - phase * 1.1) * 0.05;

          const yMain = cy - (isLive ? liveVal * maxAmp * 1.35 : idleVal * maxAmp) * windowEnv;
          const yHarm =
            cy +
            (isLive
              ? liveVal * maxAmp * 0.72 + Math.sin(normX * Math.PI * 6 + phase * 2) * metrics.mid * 14
              : idleVal * maxAmp * 0.55) *
              windowEnv;

          primaryY.push(yMain);
          harmonicY.push(yHarm);
        }

        waveAreaPrimary.attr('d', waveAreaGen(primaryY) || '');
        waveStrokePrimary.attr('d', waveLineGen(primaryY) || '');
        waveStrokeHarmonic.attr('d', waveLineGen(harmonicY) || '');
        waveNodes.attr('cy', (idx) => primaryY[idx] ?? cy);
      } else if (mode === 'namalu' && namaluRays && namaluCoreGroup && namaluSrichurnam) {
        const R = minDim * 0.43;
        const pulseScale = 1 + (isLive ? bassE * 0.085 : Math.sin(phase * 1.5) * 0.015);
        namaluCoreGroup.attr('transform', `scale(${pulseScale.toFixed(3)})`);
        namaluSrichurnam.attr(
          'transform',
          `scale(${(1 + (isLive ? midE * 0.1 : 0)).toFixed(3)}, ${(1 + (isLive ? rmsE * 0.14 : Math.sin(phase * 2) * 0.02)).toFixed(3)})`
        );
        namaluAura?.attr('r', R * (1.06 + (isLive ? rmsE * 0.26 : Math.sin(phase * 1.4) * 0.04)));

        namaluRays
          .attr('x1', (idx) => Math.cos((idx / 24) * Math.PI * 2 - Math.PI / 2) * (R * 0.72))
          .attr('y1', (idx) => Math.sin((idx / 24) * Math.PI * 2 - Math.PI / 2) * (R * 0.72))
          .attr('x2', (idx) => {
            const bin = Math.min(72, idx * 2 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.88 + (isLive ? e * 24 : 5 + Math.sin(phase * 1.8 + idx * 0.6) * 3.5);
            return Math.cos((idx / 24) * Math.PI * 2 - Math.PI / 2) * len;
          })
          .attr('y2', (idx) => {
            const bin = Math.min(72, idx * 2 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.88 + (isLive ? e * 24 : 5 + Math.sin(phase * 1.8 + idx * 0.6) * 3.5);
            return Math.sin((idx / 24) * Math.PI * 2 - Math.PI / 2) * len;
          })
          .attr('stroke-opacity', (idx) => {
            const bin = Math.min(72, idx * 2 + 2);
            return isLive ? 0.32 + (freqBuf[bin] / 255) * 0.68 : 0.25;
          });

        const flankOffset = Math.min(width * 0.28, R * 1.68);
        if (namaluShankhaGroup) {
          const floatY = -R * 0.04 + Math.sin(phase * 2) * (isLive ? 4 + midE * 6 : 2.5);
          const sScale = 1 + (isLive ? midE * 0.1 : 0);
          namaluShankhaGroup.attr('transform', `translate(${-flankOffset}, ${floatY.toFixed(1)}) scale(${sScale.toFixed(3)})`);
        }
        if (namaluChakraGroup) {
          const spinDeg = reducedMotion ? 0 : (phase * (isLive ? 40 + trebleE * 65 : 16)) % 360;
          const cScale = 1 + (isLive ? trebleE * 0.1 : 0);
          namaluChakraGroup.attr(
            'transform',
            `translate(${flankOffset}, ${(-R * 0.04).toFixed(1)}) rotate(${spinDeg.toFixed(1)}) scale(${cScale.toFixed(3)})`
          );
        }
      } else if (
        mode === 'shiva-namam' &&
        shivaStripes &&
        shivaRings &&
        shivaBinduOuter &&
        shivaBinduCore &&
        shivaRays
      ) {
        const R = minDim * 0.43;
        const bandEnergies = [bassE, midE, trebleE];
        const yOffsets = [-R * 0.3, R * 0.04, R * 0.38];
        const halfWidths = [R * 1.06, R * 1.18, R * 1.06];
        const thick = Math.max(9.5, R * 0.16);

        shivaStripes.attr('d', (idx) => {
          const e = bandEnergies[idx] || 0;
          const hw = halfWidths[idx] * (1 + (isLive ? e * 0.08 : Math.sin(phase * 1.5 + idx) * 0.015));
          const yC = yOffsets[idx];
          const arch = R * 0.14 + (isLive ? e * 7 : Math.sin(phase * 1.8 + idx) * 2);
          const ht = thick * (0.5 + (isLive ? e * 0.08 : 0));
          return `M ${-hw.toFixed(1)} ${(yC + arch * 0.45).toFixed(1)} Q 0 ${(yC - arch - ht).toFixed(1)} ${hw.toFixed(1)} ${(yC + arch * 0.45).toFixed(1)} Q ${(hw + ht * 0.7).toFixed(1)} ${(yC + arch * 0.45 + ht * 0.55).toFixed(1)} ${hw.toFixed(1)} ${(yC + arch * 0.45 + ht * 1.1).toFixed(1)} Q 0 ${(yC - arch + ht).toFixed(1)} ${(-hw).toFixed(1)} ${(yC + arch * 0.45 + ht * 1.1).toFixed(1)} Q ${(-hw - ht * 0.7).toFixed(1)} ${(yC + arch * 0.45 + ht * 0.55).toFixed(1)} ${(-hw).toFixed(1)} ${(yC + arch * 0.45).toFixed(1)} Z`;
        });

        shivaBinduOuter.attr('r', R * (0.19 + (isLive ? rmsE * 0.09 : Math.sin(phase * 2) * 0.015)));
        shivaBinduCore.attr('r', R * (0.12 + (isLive ? bassE * 0.05 : Math.sin(phase * 2) * 0.008)));
        shivaAura?.attr('r', R * (1.08 + (isLive ? rmsE * 0.25 : 0.03)));

        shivaRings
          .attr('r', (idx) => R * (0.72 + idx * 0.22) + (isLive ? (bandEnergies[idx] || rmsE) * 14 : Math.sin(phase + idx) * 3))
          .attr('stroke-opacity', (idx) => (isLive ? 0.34 - idx * 0.08 + rmsE * 0.2 : 0.16 - idx * 0.03));

        shivaRays
          .attr('x1', (idx) => Math.cos((idx / 18) * Math.PI * 2) * (R * 0.92))
          .attr('y1', (idx) => Math.sin((idx / 18) * Math.PI * 2) * (R * 0.92))
          .attr('x2', (idx) => {
            const bin = Math.min(72, idx * 3 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 1.02 + (isLive ? e * 22 : 4 + Math.sin(phase * 2 + idx) * 2.5);
            return Math.cos((idx / 18) * Math.PI * 2) * len;
          })
          .attr('y2', (idx) => {
            const bin = Math.min(72, idx * 3 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 1.02 + (isLive ? e * 22 : 4 + Math.sin(phase * 2 + idx) * 2.5);
            return Math.sin((idx / 18) * Math.PI * 2) * len;
          })
          .attr('stroke-opacity', (idx) => {
            const bin = Math.min(72, idx * 3 + 2);
            return isLive ? 0.28 + (freqBuf[bin] / 255) * 0.62 : 0.2;
          });

        if (shivaCrescentGroup) {
          const moonFloat = -R * 0.74 - (isLive ? trebleE * 6 : Math.sin(phase * 1.6) * 2);
          shivaCrescentGroup.attr('transform', `translate(0, ${moonFloat.toFixed(1)})`);
        }
      } else if (
        mode === 'swastik' &&
        swastikLotusRing &&
        swastikRays &&
        swastikBodyGroup &&
        swastikBindus
      ) {
        const R = minDim * 0.43;
        const rotDeg = reducedMotion ? 0 : (phase * (isLive ? 16 + rmsE * 28 : 7)) % 360;
        swastikLotusRing.attr('transform', `rotate(${rotDeg.toFixed(2)})`);

        const bodyScale = 1 + (isLive ? bassE * 0.1 : Math.sin(phase * 1.7) * 0.018);
        swastikBodyGroup.attr('transform', `scale(${bodyScale.toFixed(3)})`);
        swastikBindus.attr('r', Math.max(4, R * 0.085) + (isLive ? midE * 3.2 : Math.sin(phase * 2.4) * 0.7));
        swastikAura?.attr('r', R * (1.08 + (isLive ? rmsE * 0.24 : 0.03)));

        swastikRays
          .attr('x1', (idx) => Math.cos((idx / 16) * Math.PI * 2) * (R * 0.94))
          .attr('y1', (idx) => Math.sin((idx / 16) * Math.PI * 2) * (R * 0.94))
          .attr('x2', (idx) => {
            const bin = Math.min(72, idx * 3 + 1);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 1.04 + (isLive ? e * 24 : 5 + Math.sin(phase * 2 + idx) * 3);
            return Math.cos((idx / 16) * Math.PI * 2) * len;
          })
          .attr('y2', (idx) => {
            const bin = Math.min(72, idx * 3 + 1);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 1.04 + (isLive ? e * 24 : 5 + Math.sin(phase * 2 + idx) * 3);
            return Math.sin((idx / 16) * Math.PI * 2) * len;
          })
          .attr('stroke-opacity', (idx) => {
            const bin = Math.min(72, idx * 3 + 1);
            return isLive ? 0.34 + (freqBuf[bin] / 255) * 0.66 : 0.24;
          });
      } else if (mode === 'vel' && velPlumes && velPlumeEyes && velBodyGroup && velBindu) {
        const R = minDim * 0.44;
        const velScale = 1 + (isLive ? bassE * 0.08 : Math.sin(phase * 1.6) * 0.015);
        velBodyGroup.attr('transform', `scale(${velScale.toFixed(3)})`);
        velBindu.attr('r', 4.6 + (isLive ? rmsE * 2.4 : Math.sin(phase * 2.5) * 0.5));
        velAura?.attr('r', R * (1.06 + (isLive ? rmsE * 0.24 : 0.03)));

        velPlumes
          .attr('x1', 0)
          .attr('y1', 0)
          .attr('x2', (deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const bin = Math.min(64, idx * 4 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.92 + (isLive ? e * 28 : 5 + Math.sin(phase * 2 + idx * 0.7) * 3.5);
            return Math.cos(rad) * len;
          })
          .attr('y2', (deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const bin = Math.min(64, idx * 4 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.92 + (isLive ? e * 28 : 5 + Math.sin(phase * 2 + idx * 0.7) * 3.5);
            return Math.sin(rad) * len;
          });

        velPlumeEyes
          .attr('cx', (deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const bin = Math.min(64, idx * 4 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.96 + (isLive ? e * 28 : 5 + Math.sin(phase * 2 + idx * 0.7) * 3.5);
            return Math.cos(rad) * len;
          })
          .attr('cy', (deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const bin = Math.min(64, idx * 4 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.96 + (isLive ? e * 28 : 5 + Math.sin(phase * 2 + idx * 0.7) * 3.5);
            return Math.sin(rad) * len;
          })
          .attr('r', (_deg, idx) => {
            const bin = Math.min(64, idx * 4 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            return 4.5 + (isLive ? e * 3.5 : 0.6);
          });
      } else if (
        mode === 'trishul' &&
        trishulBodyGroup &&
        trishulSoundArcs &&
        trishulBeadLeft &&
        trishulBeadRight
      ) {
        const R = minDim * 0.44;
        const dY = R * 0.34;
        const dW = R * 0.38;
        const sway = reducedMotion ? 0 : Math.sin(phase * 3.2) * (isLive ? 2.5 + midE * 4.5 : 1.2);
        const tScale = 1 + (isLive ? bassE * 0.08 : 0);
        trishulBodyGroup.attr('transform', `rotate(${sway.toFixed(2)}) scale(${tScale.toFixed(3)})`);
        trishulAura?.attr('r', R * (1.06 + (isLive ? rmsE * 0.24 : 0.03)));

        const strikeSwing = reducedMotion ? 0 : Math.sin(phase * (isLive ? 9.5 : 3.2)) * (isLive ? 10 + midE * 12 : 5);
        trishulBeadLeft.attr('cx', -dW - 8 - Math.abs(strikeSwing) * 0.35).attr('cy', dY + strikeSwing);
        trishulBeadRight.attr('cx', dW + 8 + Math.abs(strikeSwing) * 0.35).attr('cy', dY - strikeSwing);

        trishulSoundArcs
          .attr('d', (slot) => {
            const sign = slot < 0 ? -1 : 1;
            const idx = Math.abs(slot);
            const bin = Math.min(64, idx * 10 + 4);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const arcR = dW + idx * 18 + (isLive ? e * 18 : Math.sin(phase * 2 + idx) * 3);
            const span = R * (0.28 + idx * 0.14);
            const xStart = sign * arcR * 0.72;
            const xMid = sign * (arcR + 12);
            return `M ${xStart.toFixed(1)} ${(dY - span).toFixed(1)} Q ${xMid.toFixed(1)} ${dY.toFixed(1)} ${xStart.toFixed(1)} ${(dY + span).toFixed(1)}`;
          })
          .attr('stroke-opacity', (slot) => {
            const idx = Math.abs(slot);
            return isLive ? Math.max(0.2, 0.78 - idx * 0.16 + midE * 0.22) : Math.max(0.14, 0.44 - idx * 0.09);
          });
      } else if (mode === 'shankha' && shankhaWaves && shankhaRays && shankhaShellGroup) {
        const R = minDim * 0.43;
        const sScale = 1 + (isLive ? bassE * 0.1 : Math.sin(phase * 1.6) * 0.018);
        const tilt = reducedMotion ? 0 : Math.sin(phase * 1.4) * (isLive ? 3 + midE * 4 : 1.5);
        shankhaShellGroup.attr('transform', `rotate(${tilt.toFixed(2)}) scale(${sScale.toFixed(3)})`);
        shankhaAura?.attr('r', R * (1.08 + (isLive ? rmsE * 0.25 : 0.03)));

        shankhaWaves
          .attr('r', (idx) => {
            const flow = ((phase * 0.55 + idx * 0.25) % 1);
            return R * 0.62 + flow * R * (0.68 + (isLive ? rmsE * 0.35 : 0.06));
          })
          .attr('stroke-opacity', (idx) => {
            const flow = ((phase * 0.55 + idx * 0.25) % 1);
            return (1 - flow) * (isLive ? 0.65 + midE * 0.35 : 0.32);
          });

        shankhaRays
          .attr('x1', (idx) => Math.cos((idx / 20) * Math.PI * 2) * (R * 0.85))
          .attr('y1', (idx) => Math.sin((idx / 20) * Math.PI * 2) * (R * 0.85))
          .attr('x2', (idx) => {
            const bin = Math.min(72, idx * 3 + 1);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.96 + (isLive ? e * 24 : 4 + Math.sin(phase * 2 + idx) * 2.5);
            return Math.cos((idx / 20) * Math.PI * 2) * len;
          })
          .attr('y2', (idx) => {
            const bin = Math.min(72, idx * 3 + 1);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.96 + (isLive ? e * 24 : 4 + Math.sin(phase * 2 + idx) * 2.5);
            return Math.sin((idx / 20) * Math.PI * 2) * len;
          })
          .attr('stroke-opacity', (idx) => {
            const bin = Math.min(72, idx * 3 + 1);
            return isLive ? 0.3 + (freqBuf[bin] / 255) * 0.65 : 0.2;
          });
      } else if (mode === 'kodanda' && kodandaString && kodandaArrowGroup && kodandaTargetRings) {
        const R = minDim * 0.43;
        const bowTopY = -R * 0.92;
        const bowBotY = R * 0.92;
        const bowTipX = -R * 0.56;
        const pullBack = -R * 0.68 - (isLive ? bassE * 18 + midE * 10 : Math.sin(phase * 2.1) * 4);
        const waveVib = isLive ? ((timeBuf[64] - 128) / 128) * 14 * gainMul : Math.sin(phase * 5) * 1.5;

        kodandaString.attr(
          'd',
          `M ${bowTipX} ${bowTopY} Q ${(pullBack + waveVib).toFixed(1)} ${(-R * 0.35).toFixed(1)} ${pullBack.toFixed(1)} 0 Q ${(pullBack - waveVib).toFixed(1)} ${(R * 0.35).toFixed(1)} ${bowTipX} ${bowBotY}`
        );

        const arrowShift = pullBack + R * 0.72;
        kodandaArrowGroup.attr('transform', `translate(${arrowShift.toFixed(1)}, 0)`);
        kodandaAura?.attr('r', R * (1.04 + (isLive ? rmsE * 0.24 : 0.03)));

        kodandaTargetRings
          .attr('r', (idx) => 12 + idx * 14 + (isLive ? trebleE * 14 + idx * 4 : Math.sin(phase * 2 + idx) * 2.5))
          .attr('stroke-opacity', (idx) => (isLive ? 0.62 - idx * 0.16 + rmsE * 0.2 : 0.3 - idx * 0.07));
      } else if (mode === 'om-pranava' && omOuterRing && omInnerRing && omStarDots && omGlyphText) {
        const R = minDim * 0.43;
        const speedMul = Math.max(0.45, Math.min(1.6, cfg.speedMultiplier));
        if (!reducedMotion) {
          omOuterDeg = (omOuterDeg + (isLive ? 7.5 + smoothOmFund * 14 + rmsE * 8 : 4.2) * speedMul * dt) % 360;
          omInnerDeg = (omInnerDeg - (isLive ? 10.5 + smoothOmH2 * 18 + midE * 9 : 5.4) * speedMul * dt + 360) % 360;
        }
        const omRingBreath = 0.94 + smootherStep(0, 1, outerUnfoldState) * 0.06 + smoothOmFund * 0.08;
        const omInnerBreath = 0.93 + smootherStep(0, 1, innerUnfoldState) * 0.07 + smoothOmH2 * 0.09;
        omOuterRing.attr('transform', `rotate(${omOuterDeg.toFixed(2)}) scale(${omRingBreath.toFixed(4)})`);
        omInnerRing.attr('transform', `rotate(${omInnerDeg.toFixed(2)}) scale(${omInnerBreath.toFixed(4)})`);

        const omScale =
          0.97 +
          (isLive
            ? smoothOmFund * 0.11 + smoothOmRes * 0.05 + Math.sin(omCyclePhase) * 0.018
            : Math.sin(omCyclePhase) * 0.02);
        omGlyphText.attr('transform', `scale(${omScale.toFixed(3)})`);
        omAura?.attr('r', R * (1.06 + (isLive ? smoothOmRes * 0.26 + rmsE * 0.1 : 0.04)));

        const starOrbitRad = (omOuterDeg * 0.45 * Math.PI) / 180;
        omStarDots
          .attr('cx', (idx) => {
            const angle = (idx / 24) * Math.PI * 2 + (reducedMotion ? 0 : starOrbitRad);
            const pE = smoothPetalBins[idx % smoothPetalBins.length];
            const wave = Math.sin(omCyclePhase * 1.4 + idx * 0.52) * 3.5;
            return Math.cos(angle) * (R * (0.98 + smoothOmRes * 0.08) + (isLive ? pE * 18 + wave : wave));
          })
          .attr('cy', (idx) => {
            const angle = (idx / 24) * Math.PI * 2 + (reducedMotion ? 0 : starOrbitRad);
            const pE = smoothPetalBins[idx % smoothPetalBins.length];
            const wave = Math.sin(omCyclePhase * 1.4 + idx * 0.52) * 3.5;
            return Math.sin(angle) * (R * (0.98 + smoothOmRes * 0.08) + (isLive ? pE * 18 + wave : wave));
          })
          .attr('r', (idx) => {
            const pE = smoothPetalBins[idx % smoothPetalBins.length];
            return (isLive ? 1.9 + pE * 2.6 + smoothOmH3 * 1.4 : 2).toFixed(2);
          });
      } else if (
        mode === 'krishna-flute' &&
        fluteBodyGroup &&
        fluteFeatherGroup &&
        fluteHoles &&
        fluteNadaWaveA &&
        fluteNadaWaveB &&
        fluteSparks
      ) {
        const R = minDim * 0.43;
        const fluteLen = Math.min(width * 0.66, R * 3.1);
        const sway = reducedMotion ? -14 : -14 + Math.sin(phase * 1.4) * (isLive ? 2.6 + midE * 3.2 : 1.1);
        fluteBodyGroup.attr('transform', `rotate(${sway.toFixed(2)})`);
        const featherSway = reducedMotion ? 0 : Math.sin(phase * 2.1) * (isLive ? 4 + trebleE * 6 : 1.8);
        fluteFeatherGroup.attr(
          'transform',
          `translate(${(-fluteLen * 0.16).toFixed(1)}, ${(-R * 0.08).toFixed(1)}) rotate(${featherSway.toFixed(2)})`
        );
        fluteAura?.attr('r', R * (1.1 + (isLive ? rmsE * 0.28 : 0.04)));

        const tubeH = Math.max(12, R * 0.21);
        fluteHoles
          .attr('r', (idx) => {
            const bin = Math.min(64, idx * 8 + 4);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const base = idx === 0 ? tubeH * 0.24 : tubeH * 0.2;
            return base + (isLive ? e * 2.4 : 0);
          })
          .attr('stroke-width', (idx) => {
            const bin = Math.min(64, idx * 8 + 4);
            return isLive && freqBuf[bin] > 125 ? 2.2 : 1.1;
          });

        // Two melodic flute nada ribbons flowing across the canvas
        const ptsA: [number, number][] = [];
        const ptsB: [number, number][] = [];
        const waveW = Math.min(width * 0.86, R * 3.8);
        for (let i = 0; i <= 36; i += 1) {
          const t = i / 36;
          const x = -waveW / 2 + t * waveW;
          const env = Math.sin(t * Math.PI);
          const bin = Math.min(80, Math.floor(t * 56) + 2);
          const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0.16;
          const yA = Math.sin(t * Math.PI * 4 - phase * 2.4) * (R * 0.42 * env) * (0.45 + e * 0.9) - R * 0.12;
          const yB = Math.cos(t * Math.PI * 3.5 + phase * 1.9) * (R * 0.36 * env) * (0.4 + e * 0.85) + R * 0.16;
          ptsA.push([x, yA]);
          ptsB.push([x, yB]);
        }
        const curveGen = d3.line<[number, number]>().curve(d3.curveCatmullRom);
        fluteNadaWaveA.attr('d', curveGen(ptsA) || '');
        fluteNadaWaveB.attr('d', curveGen(ptsB) || '');

        fluteSparks
          .attr('cx', (idx) => {
            const flow = ((phase * 0.26 + idx / 16) % 1);
            return -waveW * 0.44 + flow * waveW * 0.88;
          })
          .attr('cy', (idx) => {
            const flow = ((phase * 0.26 + idx / 16) % 1);
            const env = Math.sin(flow * Math.PI);
            return Math.sin(flow * Math.PI * 5 + idx) * R * (0.48 + (isLive ? midE * 0.28 : 0.05)) * env;
          })
          .attr('opacity', (idx) => {
            const flow = ((phase * 0.26 + idx / 16) % 1);
            return Math.sin(flow * Math.PI) * (isLive ? 0.55 + trebleE * 0.45 : 0.35);
          });
      } else if (mode === 'veena' && veenaBodyGroup && veenaStrings && veenaResonanceRings) {
        const R = minDim * 0.43;
        const span = Math.min(width * 0.64, R * 3.0);
        const neckH = Math.max(13, R * 0.2);
        const rock = reducedMotion ? -10 : -10 + Math.sin(phase * 1.2) * (isLive ? 1.8 + bassE * 2 : 0.7);
        veenaBodyGroup.attr('transform', `rotate(${rock.toFixed(2)})`);
        veenaAura?.attr('r', R * (1.12 + (isLive ? rmsE * 0.26 : 0.04)));

        veenaResonanceRings
          .attr('r', (idx) => R * (0.45 + idx * 0.22) + (isLive ? bassE * 18 + idx * 5 : Math.sin(phase * 1.8 + idx) * 3))
          .attr('stroke-opacity', (idx) => (isLive ? Math.max(0.18, 0.72 - idx * 0.16 + rmsE * 0.2) : 0.3 - idx * 0.07));

        const xStart = -span * 0.34;
        const xEnd = span * 0.39;
        const xMid = (xStart + xEnd) / 2;
        veenaStrings.attr('d', (idx) => {
          const yBase = -neckH * 0.36 + (idx / 6) * (neckH * 0.72);
          const bin = Math.min(72, idx * 8 + 4);
          const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
          const timeSample = isLive ? (timeBuf[(idx * 31) % timeBuf.length] - 128) / 128 : 0;
          const pluck = isLive
            ? Math.sin(phase * (10 + idx * 2.4)) * (3 + e * 14) + timeSample * 6
            : Math.sin(phase * (3 + idx * 0.5)) * 1.4;
          return `M ${xStart.toFixed(1)} ${yBase.toFixed(1)} Q ${xMid.toFixed(1)} ${(yBase + pluck).toFixed(1)} ${xEnd.toFixed(1)} ${yBase.toFixed(1)}`;
        });
      } else if (mode === 'hamsa' && hamsaBodyGroup && hamsaWingGroup && hamsaFeatherPlumes && hamsaWaterRipples) {
        const R = minDim * 0.43;
        const glideY = reducedMotion ? 0 : Math.sin(phase * 1.5) * (isLive ? 5 + midE * 6 : 2.2);
        hamsaBodyGroup.attr('transform', `translate(0, ${glideY.toFixed(2)})`);
        hamsaAura?.attr('r', R * (1.1 + (isLive ? rmsE * 0.26 : 0.04)));

        const wingFlap = reducedMotion ? 0 : Math.sin(phase * 2.3) * (isLive ? 7 + rmsE * 11 : 2.5);
        hamsaWingGroup.attr(
          'transform',
          `translate(${(-R * 0.06).toFixed(1)}, ${(R * 0.14).toFixed(1)}) rotate(${wingFlap.toFixed(2)})`
        );

        hamsaFeatherPlumes.attr('d', (idx) => {
          const bin = Math.min(72, idx * 8 + 4);
          const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
          const fanAngle = -142 + idx * 14 + (isLive ? e * 6 : 0);
          const rad = (fanAngle * Math.PI) / 180;
          const len = R * (0.78 - idx * 0.05) + (isLive ? e * 22 : Math.sin(phase * 2 + idx) * 2.5);
          const ex = Math.cos(rad) * len;
          const ey = Math.sin(rad) * len;
          const perpX = -Math.sin(rad) * (R * 0.13);
          const perpY = Math.cos(rad) * (R * 0.13);
          return `M 0 0 Q ${(ex * 0.55 + perpX).toFixed(1)} ${(ey * 0.55 + perpY).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} Q ${(ex * 0.55 - perpX).toFixed(1)} ${(ey * 0.55 - perpY).toFixed(1)} 0 0 Z`;
        });

        hamsaWaterRipples
          .attr('rx', (idx) => {
            const flow = ((phase * 0.35 + idx * 0.25) % 1);
            return R * 0.42 + flow * R * (0.95 + (isLive ? bassE * 0.28 : 0.06));
          })
          .attr('ry', (idx) => {
            const flow = ((phase * 0.35 + idx * 0.25) % 1);
            return R * 0.09 + flow * R * 0.2;
          })
          .attr('stroke-opacity', (idx) => {
            const flow = ((phase * 0.35 + idx * 0.25) % 1);
            return (1 - flow) * (isLive ? 0.68 + midE * 0.3 : 0.35);
          });
      } else if (
        mode === 'narasimha' &&
        narasimhaManeRays &&
        narasimhaHaloRing &&
        narasimhaFaceGroup &&
        narasimhaEyes
      ) {
        const R = minDim * 0.43;
        const spin = reducedMotion ? 0 : (phase * (isLive ? 20 + rmsE * 36 : 7)) % 360;
        narasimhaHaloRing.attr('transform', `rotate(${spin.toFixed(2)})`);
        const facePulse = 1 + (isLive ? bassE * 0.09 : Math.sin(phase * 1.6) * 0.018);
        narasimhaFaceGroup.attr('transform', `scale(${facePulse.toFixed(3)})`);
        narasimhaAura?.attr('r', R * (1.14 + (isLive ? rmsE * 0.32 : 0.05)));

        narasimhaEyes.attr('r', R * (0.072 + (isLive ? trebleE * 0.028 : 0.004)));

        narasimhaManeRays.attr('d', (idx) => {
          const angle = (idx / 24) * Math.PI * 2 + (reducedMotion ? 0 : Math.sin(phase * 1.5) * 0.03);
          const bin = Math.min(72, idx * 3 + 1);
          const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
          const innerR = R * 0.54;
          const outerR = R * (idx % 2 === 0 ? 0.96 : 0.84) + (isLive ? e * 30 : Math.sin(phase * 2.4 + idx) * 3.5);
          const spread = 0.11;
          const x1 = Math.cos(angle - spread) * innerR;
          const y1 = Math.sin(angle - spread) * innerR;
          const x2 = Math.cos(angle + spread) * innerR;
          const y2 = Math.sin(angle + spread) * innerR;
          const tipX = Math.cos(angle) * outerR;
          const tipY = Math.sin(angle) * outerR;
          return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${(Math.cos(angle - spread * 0.5) * (outerR * 0.82)).toFixed(1)} ${(Math.sin(angle - spread * 0.5) * (outerR * 0.82)).toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)} Q ${(Math.cos(angle + spread * 0.5) * (outerR * 0.82)).toFixed(1)} ${(Math.sin(angle + spread * 0.5) * (outerR * 0.82)).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
        });
      } else if (mode === 'hanuman-gada' && gadaRings && gadaRays && gadaBodyGroup) {
        const R = minDim * 0.43;
        const gScale = 1 + (isLive ? bassE * 0.11 : Math.sin(phase * 1.6) * 0.02);
        const tilt = reducedMotion ? 0 : Math.sin(phase * 1.4) * (isLive ? 3.5 + midE * 4 : 1.2);
        gadaBodyGroup.attr('transform', `rotate(${tilt.toFixed(2)}) scale(${gScale.toFixed(3)})`);
        gadaAura?.attr('r', R * (1.1 + (isLive ? rmsE * 0.28 : 0.04)));

        gadaRings
          .attr('r', (idx) => R * (0.62 + idx * 0.22) + (isLive ? bassE * 16 + idx * 4 : Math.sin(phase * 2 + idx) * 2.5))
          .attr('stroke-opacity', (idx) => (isLive ? Math.max(0.2, 0.72 - idx * 0.16 + rmsE * 0.2) : 0.34 - idx * 0.08));

        gadaRays
          .attr('x1', (idx) => Math.cos((idx / 16) * Math.PI * 2) * (R * 0.82))
          .attr('y1', (idx) => Math.sin((idx / 16) * Math.PI * 2) * (R * 0.82))
          .attr('x2', (idx) => {
            const bin = Math.min(72, idx * 4 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.94 + (isLive ? e * 28 : 4 + Math.sin(phase * 2.2 + idx) * 2.5);
            return Math.cos((idx / 16) * Math.PI * 2) * len;
          })
          .attr('y2', (idx) => {
            const bin = Math.min(72, idx * 4 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * 0.94 + (isLive ? e * 28 : 4 + Math.sin(phase * 2.2 + idx) * 2.5);
            return Math.sin((idx / 16) * Math.PI * 2) * len;
          })
          .attr('stroke-opacity', (idx) => {
            const bin = Math.min(72, idx * 4 + 2);
            return isLive ? 0.32 + (freqBuf[bin] / 255) * 0.65 : 0.22;
          });
      } else if (
        mode === 'lakshmi-lotus' &&
        lakshmiOuterPetals &&
        lakshmiOuterPetalPaths &&
        lakshmiMidPetals &&
        lakshmiMidPetalPaths &&
        lakshmiInnerPetals &&
        lakshmiInnerPetalPaths &&
        lakshmiCoins &&
        lakshmiGlyph
      ) {
        const R = minDim * 0.43;
        const speedMul = Math.max(0.45, Math.min(1.6, cfg.speedMultiplier));

        // Continuously integrated smooth counter-rotation (zero jitter on RMS spikes)
        if (!reducedMotion) {
          lotusOuterDeg = (lotusOuterDeg + (isLive ? 5.8 + smoothOmFund * 9 + rmsE * 6 : 2.8) * speedMul * dt) % 360;
          lotusMidDeg = (lotusMidDeg - (isLive ? 7.4 + smoothOmH2 * 11 + midE * 7 : 3.6) * speedMul * dt + 360) % 360;
          lotusInnerDeg = (lotusInnerDeg + (isLive ? 9.2 + smoothOmH3 * 12 + trebleE * 8 : 4.4) * speedMul * dt) % 360;
        }

        const outerOpen = smootherStep(0, 1, outerUnfoldState);
        const midOpen = smootherStep(0, 1, midUnfoldState);
        const innerOpen = smootherStep(0, 1, innerUnfoldState);

        const outerTierScale = 0.84 + outerOpen * 0.16 + bloomBreath * 0.6;
        const midTierScale = 0.82 + midOpen * 0.18 + bloomBreath * 0.68;
        const innerTierScale = 0.8 + innerOpen * 0.2 + bloomBreath * 0.74;

        lakshmiOuterPetals.attr(
          'transform',
          `rotate(${lotusOuterDeg.toFixed(2)}) scale(${outerTierScale.toFixed(4)})`
        );
        lakshmiMidPetals.attr(
          'transform',
          `rotate(${lotusMidDeg.toFixed(2)}) scale(${midTierScale.toFixed(4)})`
        );
        lakshmiInnerPetals.attr(
          'transform',
          `rotate(${lotusInnerDeg.toFixed(2)}) scale(${innerTierScale.toFixed(4)})`
        );

        const GOLDEN_ANGLE = 2.399963229728653;

        // Per-petal organic cubic-Bézier unfolding synchronized to Om harmonics
        const lOuterD: string[] = new Array(16);
        const lOuterV: string[] = new Array(16);
        const lOuterR: string[] = new Array(16);
        for (let idx = 0; idx < 16; idx += 1) {
          const baseDeg = (idx / 16) * 360;
          const pE = smoothPetalBins[(idx * 2) % smoothPetalBins.length];
          const wave = reducedMotion ? 0 : Math.sin(omCyclePhase * 1.2 + idx * GOLDEN_ANGLE);
          const curlSway = reducedMotion ? 0 : Math.sin(omCyclePhase * 0.95 - idx * 0.65) * (0.35 + smoothOmFund * 0.55);
          const params = {
            innerR: R * 0.22,
            outerR: R * 1.05,
            maxHalfWidth: R * 0.21,
            unfold: outerUnfoldState + wave * 0.05 + pE * 0.09,
            curlSway,
            harmonicLift: smoothOmFund * 0.22 + pE * 0.12,
          };
          lOuterD[idx] = buildOrganicLotusPetalPath(params);
          lOuterV[idx] = buildOrganicLotusVeinPath(params);
          lOuterR[idx] = `rotate(${(baseDeg + (reducedMotion ? 0 : curlSway * 2.0)).toFixed(2)})`;
        }
        lakshmiOuterPetalPaths
          .attr('d', (idx) => lOuterD[idx])
          .attr('transform', (idx) => lOuterR[idx])
          .attr('fill-opacity', (idx) => {
            const pE = smoothPetalBins[(idx * 2) % smoothPetalBins.length];
            const base = palette.isDark ? 0.36 : 0.24;
            return Math.min(0.84, base + outerOpen * 0.14 + smoothOmFund * 0.16 + pE * 0.2).toFixed(3);
          });
        lakshmiOuterVeins
          ?.attr('d', (idx) => lOuterV[idx])
          .attr('transform', (idx) => lOuterR[idx])
          .attr('stroke-opacity', (0.18 + outerOpen * 0.24 + smoothOmFund * 0.22).toFixed(3));

        const lMidD: string[] = new Array(12);
        const lMidV: string[] = new Array(12);
        const lMidR: string[] = new Array(12);
        for (let idx = 0; idx < 12; idx += 1) {
          const baseDeg = (idx / 12) * 360 + 15;
          const pE = smoothPetalBins[(idx * 2 + 5) % smoothPetalBins.length];
          const wave = reducedMotion ? 0 : Math.cos(omCyclePhase * 1.38 + idx * GOLDEN_ANGLE);
          const curlSway = reducedMotion ? 0 : Math.cos(omCyclePhase * 1.12 + idx * 0.85) * (0.38 + smoothOmH2 * 0.58);
          const params = {
            innerR: R * 0.18,
            outerR: R * 0.9,
            maxHalfWidth: R * 0.2,
            unfold: midUnfoldState + wave * 0.055 + pE * 0.1,
            curlSway,
            harmonicLift: smoothOmH2 * 0.24 + pE * 0.12,
          };
          lMidD[idx] = buildOrganicLotusPetalPath(params);
          lMidV[idx] = buildOrganicLotusVeinPath(params);
          lMidR[idx] = `rotate(${(baseDeg + (reducedMotion ? 0 : curlSway * 2.2)).toFixed(2)})`;
        }
        lakshmiMidPetalPaths
          .attr('d', (idx) => lMidD[idx])
          .attr('transform', (idx) => lMidR[idx])
          .attr('fill-opacity', (idx) => {
            const pE = smoothPetalBins[(idx * 2 + 5) % smoothPetalBins.length];
            const base = palette.isDark ? 0.38 : 0.26;
            return Math.min(0.88, base + midOpen * 0.16 + smoothOmH2 * 0.18 + pE * 0.2).toFixed(3);
          });
        lakshmiMidVeins
          ?.attr('d', (idx) => lMidV[idx])
          .attr('transform', (idx) => lMidR[idx])
          .attr('stroke-opacity', (0.2 + midOpen * 0.24 + smoothOmH2 * 0.24).toFixed(3));

        const lInnerD: string[] = new Array(8);
        const lInnerV: string[] = new Array(8);
        const lInnerR: string[] = new Array(8);
        for (let idx = 0; idx < 8; idx += 1) {
          const baseDeg = (idx / 8) * 360 + 22.5;
          const pE = smoothPetalBins[(idx * 3 + 3) % smoothPetalBins.length];
          const wave = reducedMotion ? 0 : Math.sin(omCyclePhase * 1.56 - idx * GOLDEN_ANGLE);
          const curlSway = reducedMotion ? 0 : Math.sin(omCyclePhase * 1.28 - idx * 1.05) * (0.42 + smoothOmH3 * 0.6);
          const params = {
            innerR: R * 0.14,
            outerR: R * 0.74,
            maxHalfWidth: R * 0.18,
            unfold: innerUnfoldState + wave * 0.06 + pE * 0.11,
            curlSway,
            harmonicLift: smoothOmH3 * 0.26 + smoothOmRes * 0.08 + pE * 0.1,
          };
          lInnerD[idx] = buildOrganicLotusPetalPath(params);
          lInnerV[idx] = buildOrganicLotusVeinPath(params);
          lInnerR[idx] = `rotate(${(baseDeg + (reducedMotion ? 0 : curlSway * 2.4)).toFixed(2)})`;
        }
        lakshmiInnerPetalPaths
          .attr('d', (idx) => lInnerD[idx])
          .attr('transform', (idx) => lInnerR[idx])
          .attr('fill-opacity', (idx) => {
            const pE = smoothPetalBins[(idx * 3 + 3) % smoothPetalBins.length];
            const base = palette.isDark ? 0.44 : 0.32;
            return Math.min(0.92, base + innerOpen * 0.16 + smoothOmH3 * 0.18 + pE * 0.2).toFixed(3);
          });
        lakshmiInnerVeins
          ?.attr('d', (idx) => lInnerV[idx])
          .attr('transform', (idx) => lInnerR[idx])
          .attr('stroke-opacity', (0.22 + innerOpen * 0.24 + smoothOmH3 * 0.24).toFixed(3));

        lakshmiStamenRing
          ?.attr('r', (R * (0.34 + innerOpen * 0.04 + smoothOmRes * 0.03 + bloomBreath * 0.45)).toFixed(1))
          .attr('transform', reducedMotion ? '' : `rotate(${(-lotusInnerDeg * 0.6).toFixed(2)})`);

        lakshmiGlyph.attr(
          'transform',
          `scale(${(0.95 + innerOpen * 0.05 + smoothOmFund * 0.06 + bloomBreath * 0.55).toFixed(3)})`
        );
        lakshmiAura?.attr(
          'r',
          (R * (0.98 + easedBloom * 0.18 + smoothOmRes * 0.14 + bloomBreath * 1.2)).toFixed(1)
        );

        const coinOrbitRad = (lotusOuterDeg * 0.85 * Math.PI) / 180;
        lakshmiCoins
          .attr('cx', (idx) => {
            const angle = (idx / 16) * Math.PI * 2 + (reducedMotion ? 0 : coinOrbitRad);
            const pE = smoothPetalBins[(idx * 2 + 1) % smoothPetalBins.length];
            const orbitR =
              R * (0.76 + outerOpen * 0.3 + bloomBreath * 0.55) +
              (isLive ? pE * 18 : Math.sin(phase * 1.6 + idx) * 2.4);
            return Math.cos(angle) * orbitR;
          })
          .attr('cy', (idx) => {
            const angle = (idx / 16) * Math.PI * 2 + (reducedMotion ? 0 : coinOrbitRad);
            const pE = smoothPetalBins[(idx * 2 + 1) % smoothPetalBins.length];
            const orbitR =
              R * (0.76 + outerOpen * 0.3 + bloomBreath * 0.55) +
              (isLive ? pE * 18 : Math.sin(phase * 1.6 + idx) * 2.4);
            return Math.sin(angle) * orbitR;
          })
          .attr('r', (idx) => {
            const pE = smoothPetalBins[(idx * 2 + 1) % smoothPetalBins.length];
            return (2.2 + outerOpen * 0.6 + pE * 2.6).toFixed(2);
          })
          .attr('fill-opacity', (idx) => {
            const twinkle = 0.58 + 0.42 * Math.sin(phase * 1.8 + idx * 0.9);
            return (twinkle * (0.45 + outerOpen * 0.55)).toFixed(3);
          });
      } else if (
        mode === 'ayyappa-jyothi' &&
        ayyappaSteps &&
        ayyappaStarRays &&
        ayyappaJyothiCore &&
        ayyappaFlame
      ) {
        const R = minDim * 0.43;
        const jY = -R * 0.42;
        ayyappaAura?.attr('r', R * (0.9 + (isLive ? rmsE * 0.34 : 0.05)));
        ayyappaJyothiCore.attr('r', R * (0.13 + (isLive ? bassE * 0.06 : Math.sin(phase * 2) * 0.01)));

        const sway = reducedMotion ? 0 : Math.sin(phase * 4.5) * (isLive ? 4 + trebleE * 6 : 1.5);
        const flameH = R * (0.58 + (isLive ? rmsE * 0.28 : Math.sin(phase * 2.4) * 0.04));
        const flameW = R * (0.22 + (isLive ? bassE * 0.06 : 0.01));
        ayyappaFlame.attr(
          'd',
          `M 0 ${(jY + R * 0.16).toFixed(1)}
           C ${flameW.toFixed(1)} ${(jY + R * 0.06).toFixed(1)} ${(flameW * 0.82).toFixed(1)} ${(jY - flameH * 0.45).toFixed(1)} ${sway.toFixed(1)} ${(jY - flameH).toFixed(1)}
           C ${(-flameW * 0.82).toFixed(1)} ${(jY - flameH * 0.45).toFixed(1)} ${(-flameW).toFixed(1)} ${(jY + R * 0.06).toFixed(1)} 0 ${(jY + R * 0.16).toFixed(1)} Z`
        );

        ayyappaStarRays
          .attr('x1', (idx) => Math.cos((idx / 16) * Math.PI * 2 + (reducedMotion ? 0 : phase * 0.2)) * (R * 0.22))
          .attr('y1', (idx) => jY + Math.sin((idx / 16) * Math.PI * 2 + (reducedMotion ? 0 : phase * 0.2)) * (R * 0.22))
          .attr('x2', (idx) => {
            const bin = Math.min(72, idx * 4 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * (idx % 2 === 0 ? 0.66 : 0.48) + (isLive ? e * 26 : Math.sin(phase * 2.4 + idx) * 3);
            return Math.cos((idx / 16) * Math.PI * 2 + (reducedMotion ? 0 : phase * 0.2)) * len;
          })
          .attr('y2', (idx) => {
            const bin = Math.min(72, idx * 4 + 2);
            const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
            const len = R * (idx % 2 === 0 ? 0.66 : 0.48) + (isLive ? e * 26 : Math.sin(phase * 2.4 + idx) * 3);
            return jY + Math.sin((idx / 16) * Math.PI * 2 + (reducedMotion ? 0 : phase * 0.2)) * len;
          })
          .attr('stroke-opacity', (idx) => {
            const bin = Math.min(72, idx * 4 + 2);
            return isLive ? 0.34 + (freqBuf[bin] / 255) * 0.64 : 0.28;
          });

        // Wave of golden light climbing the 18 Pathinettam Padi steps
        ayyappaSteps.attr('fill-opacity', (idx) => {
          const bin = Math.min(72, idx * 3 + 2);
          const e = isLive ? (freqBuf[bin] / 255) * gainMul : 0;
          const climb = 0.5 + 0.5 * Math.sin(phase * 2.6 - idx * 0.35);
          return Math.min(1, 0.42 + climb * 0.34 + (isLive ? e * 0.4 : 0));
        });
      }

      if (ambientParticlesSel) {
        const densityNorm = Math.max(0, Math.min(100, cfg.particleDensity)) / 100;
        const activeCount = Math.round(densityNorm * MAX_AMBIENT_PARTICLES);
        const particleEnergy = isLive ? 0.55 + bassE * 0.55 + trebleE * 0.35 : 0.45;
        ambientParticlesSel
          .attr('cx', (d) =>
            reducedMotion
              ? d.baseX
              : (d.baseX + Math.sin(phase * d.speed + d.phaseOffset) * d.driftX + width) % width
          )
          .attr('cy', (d) =>
            reducedMotion
              ? d.baseY
              : (d.baseY - phase * 14 * d.speed + Math.cos(phase * d.speed * 0.8 + d.phaseOffset) * d.driftY + height * 40) %
                height
          )
          .attr('r', (d) =>
            d.idx < activeCount
              ? d.radius * (0.85 + (isLive ? trebleE * 0.7 : 0.12) + 0.18 * Math.sin(phase * 2.2 + d.phaseOffset))
              : 0
          )
          .attr('fill-opacity', (d) => {
            if (d.idx >= activeCount) return 0;
            const twinkle = 0.45 + 0.55 * Math.sin(phase * 1.9 + d.phaseOffset);
            return Math.min(0.92, twinkle * particleEnergy * (0.45 + densityNorm * 0.4));
          });
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [height, isBackdrop, mode, palette, preset, width]);

  if (isBackdrop) {
    const initialOpacity = palette.isDark
      ? 0.12 + (Math.max(15, Math.min(100, intensity)) / 100) * 0.48
      : 0.08 + (Math.max(15, Math.min(100, intensity)) / 100) * 0.44;

    return (
      <div
        ref={backdropRef}
        aria-hidden="true"
        data-rasa={rasaProfile?.id ?? 'default'}
        style={{ opacity: initialOpacity }}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none transition-opacity duration-300"
      >
        <svg
          ref={svgRef}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="block w-full h-full"
        />
      </div>
    );
  }

  const handleCanvasClick = (e: React.MouseEvent<SVGSVGElement>) => {
    spawnRipple(e.clientX, e.clientY);
    if (preset !== 'off' && (!isPlaying || awaitingGesture)) {
      onTogglePlay();
    }
  };

  const vizTabs: Array<{
    id: VisualizerMode;
    label: string;
    Icon?: typeof Disc3;
    emblemId?: string;
    glyph?: string;
  }> = [
    { id: 'mandala', label: copy.vizPadmaMandala, Icon: Disc3 },
    { id: 'namalu', label: getExtraSymbolLabel('namalu', language), emblemId: 'urdhva-pundra' },
    { id: 'shiva-namam', label: getExtraSymbolLabel('shiva-namam', language), emblemId: 'tripundra' },
    { id: 'swastik', label: getExtraSymbolLabel('swastik', language), emblemId: 'ganapati-tilak' },
    { id: 'vel', label: getExtraSymbolLabel('vel', language), emblemId: 'vel' },
    { id: 'trishul', label: getExtraSymbolLabel('trishul', language), emblemId: 'trishul' },
    { id: 'shankha', label: getExtraSymbolLabel('shankha', language), emblemId: 'shankha' },
    { id: 'om-pranava', label: getExtraSymbolLabel('om-pranava', language), glyph: 'ॐ' },
    { id: 'krishna-flute', label: getExtraSymbolLabel('krishna-flute', language), glyph: 'वं' },
    { id: 'veena', label: getExtraSymbolLabel('veena', language), emblemId: 'veena' },
    { id: 'hamsa', label: getExtraSymbolLabel('hamsa', language), emblemId: 'hamsa' },
    { id: 'narasimha', label: getExtraSymbolLabel('narasimha', language), emblemId: 'simha' },
    { id: 'hanuman-gada', label: getExtraSymbolLabel('hanuman-gada', language), emblemId: 'gada' },
    { id: 'lakshmi-lotus', label: getExtraSymbolLabel('lakshmi-lotus', language), emblemId: 'shakti-bindu' },
    { id: 'ayyappa-jyothi', label: getExtraSymbolLabel('ayyappa-jyothi', language), emblemId: 'vyaghra' },
    { id: 'sriyantra', label: copy.vizSriYantra, Icon: Triangle },
    { id: 'nataraja', label: copy.vizNatarajaAgni, Icon: Flame },
    { id: 'chakra', label: copy.vizSudarshanaChakra, Icon: Sun },
    { id: 'kodanda', label: getExtraSymbolLabel('kodanda', language), emblemId: 'kodanda' },
    { id: 'diya', label: copy.vizDiyaAarti, Icon: Sparkles },
    { id: 'spectrum', label: copy.vizSuryaSpectrum, Icon: Activity },
    { id: 'waveform', label: copy.vizPranaWave, Icon: Waves },
  ];

  return (
    <div className="rounded-xl border border-[#E4DDD0]/85 dark:border-[#2C2722] bg-[#F9F6F0]/75 dark:bg-[#141210]/90 overflow-hidden">
      {/* Compact Visualizer Toolbar */}
      <div className="flex flex-col gap-2.5 px-3.5 py-2.5 border-b border-[#E4DDD0]/75 dark:border-[#2C2722]">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0 text-xs text-[#57534E] dark:text-[#A8A095]">
            <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6] truncate">
              {instrumentLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">
              {hoverInfo
                ? `${hoverInfo.label} · ${formatFrequency(hoverInfo.freqHz)} · ${hoverInfo.levelPct}%`
                : isPlaying
                  ? copy.vizTapRipple
                  : preset === 'off'
                    ? copy.vizSelectInstrument
                    : copy.vizTapAwaken}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              aria-label="Frequency balance"
              className="hidden sm:flex items-center gap-2 text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums"
            >
              {(
                [
                  [copy.vizLow, energySnapshot.bass],
                  [copy.vizMid, energySnapshot.mid],
                  [copy.vizHigh, energySnapshot.treble],
                ] as const
              ).map(([label, val]) => (
                <div key={label} className="flex items-center gap-1">
                  <span>{label}</span>
                  <div className="w-8 h-1.5 rounded-full bg-[#E4DDD0] dark:bg-[#2C2722] overflow-hidden">
                    <div
                      className="h-full bg-[#B53708] dark:bg-[#E06A3B] transition-[width] duration-100"
                      style={{ width: `${Math.round(val * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {onToggleBgVisualizer && (
              <button
                type="button"
                onClick={onToggleBgVisualizer}
                aria-pressed={bgVisualizerEnabled}
                title="Run the selected sacred visualizer across the webpage background whenever music plays"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  bgVisualizerEnabled
                    ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
                }`}
              >
                <Layers className="w-3 h-3 shrink-0" />
                <span>{bgVisualizerEnabled ? 'Page BG: On' : 'Page BG: Off'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setVivid((v) => !v)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer whitespace-nowrap"
            >
              {vivid ? copy.vizVivid : copy.vizGentle}
            </button>
          </div>
        </div>

        {/* 15 Sacred Hindu Symbol & Nada Visualization Mode Tabs */}
        <div
          role="tablist"
          aria-label="Sacred Hindu visualizer mode"
          className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F2EDE3] dark:bg-[#1B1815] border border-[#E4DDD0]/70 dark:border-[#2C2722]"
        >
          {vizTabs.map(({ id, label, Icon, emblemId, glyph }) => {
            const active = mode === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                    : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                {emblemId ? (
                  <SacredEmblemSvg id={emblemId} className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                ) : glyph ? (
                  <span aria-hidden="true" className="text-[12px] leading-none font-serif">
                    {glyph}
                  </span>
                ) : Icon ? (
                  <Icon className="w-3 h-3 shrink-0" />
                ) : null}
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive D3.js SVG Stage */}
      <div ref={containerRef} className="relative w-full select-none">
        <svg
          ref={svgRef}
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Interactive D3 Hindu sacred audio visualizer for ${instrumentLabel}`}
          onClick={handleCanvasClick}
          className="block w-full cursor-pointer"
        />
      </div>
    </div>
  );
}

interface SacredBackgroundVisualizerProps {
  active: boolean;
  mode: VisualizerMode;
  preset: SoundPreset;
  bpm: number;
  volume: number;
  /** Raga mood (rasa) from classicalMusicMeta driving color palette & movement speed */
  rasa?: string;
  /** Live background visualizer intensity (15–100) */
  intensity?: number;
  /** Live ambient sacred particle density (0–100) */
  particleDensity?: number;
  /** Live color theme transition speed (0–100) */
  colorTransitionSpeed?: number;
}

/**
 * Full-viewport live audio-reactive sacred background visualizer.
 * Smoothly fades in and unfurls its sacred lotus bloom when audio presets play,
 * and gracefully settles and unmounts after fade-out so idle CPU stays at zero.
 */
export function SacredBackgroundVisualizer({
  active,
  mode,
  preset,
  bpm,
  volume,
  rasa,
  intensity = 58,
  particleDensity = 55,
  colorTransitionSpeed = 35,
}: SacredBackgroundVisualizerProps) {
  const [mounted, setMounted] = useState(active);
  const [visible, setVisible] = useState(active);

  useEffect(() => {
    if (active) {
      setMounted(true);
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }
    setVisible(false);
    const timer = window.setTimeout(() => setMounted(false), 720);
    return () => window.clearTimeout(timer);
  }, [active]);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        visible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.94]'
      }`}
    >
      <SacredSoundVisualizer
        variant="backdrop"
        mode={mode}
        preset={preset}
        isPlaying={active}
        awaitingGesture={false}
        bpm={bpm}
        volume={volume}
        rasa={rasa}
        intensity={intensity}
        particleDensity={particleDensity}
        colorTransitionSpeed={colorTransitionSpeed}
        instrumentLabel=""
        onTogglePlay={() => undefined}
      />
    </div>
  );
}
