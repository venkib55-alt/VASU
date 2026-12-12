export type SacredPatternId =
  | 'padma-mandala'
  | 'sri-yantra'
  | 'nada-om'
  | 'chakra-lotus'
  | 'sacred-kolam';

export type SacredPaletteId =
  | 'saffron-temple'
  | 'tirumala-gold'
  | 'kailasa-indigo'
  | 'vrindavan-peacock'
  | 'shakti-crimson';

export interface SacredPalette {
  id: SacredPaletteId;
  name: string;
  sanskritName: string;
  bgDark: string;
  bgLight: string;
  primary: string;
  secondary: string;
  gold: string;
  glow: string;
  strokeSoft: string;
}

export interface SacredAudioFrame {
  active: boolean;
  bass: number;
  mid: number;
  treble: number;
  rms: number;
  beatPulse: number;
  phase: number;
  /** 136.1 Hz Cosmic Om fundamental ('A') energy [0..1] */
  omFundamental: number;
  /** 272.2 Hz 2nd Om harmonic ('U') energy [0..1] */
  omHarmonic2: number;
  /** 408.3 / 544.4 Hz 3rd & 4th Om harmonics ('M') energy [0..1] */
  omHarmonic3: number;
  /** Unified Om chant harmonic resonance lock [0..1] */
  omResonance: number;
  /** Estimated dominant pitch in Hz */
  dominantHz: number;
  freqBins: Uint8Array;
  timeBins: Uint8Array;
}

export interface SacredRipple {
  x: number;
  y: number;
  bornAt: number;
  strength: number;
}

export interface SacredPointerState {
  active: boolean;
  /** Normalized -1..1 from center */
  nx: number;
  ny: number;
  /** Canvas local CSS pixels */
  x: number;
  y: number;
}

export interface SacredVisualizerBaseProps {
  /** Height in CSS pixels (width is fluid via ResizeObserver) */
  height?: number;
  /** Color theme palette for sacred geometry rendering */
  paletteId?: SacredPaletteId;
  /** Audio reactivity gain multiplier (0.5 - 2.0, default 1.15) */
  sensitivity?: number;
  /** Base rotation speed multiplier (0 - 2.0, default 1.0) */
  rotationSpeed?: number;
  /** Petal / geometric symmetry order (varies per pattern) */
  symmetryOrder?: number;
  /** Enable pointer hover glow & click Nada ripples */
  interactive?: boolean;
  /** Render subtle sacred geometric construction circles & axes */
  showGuideLines?: boolean;
  /** Optional center Devanagari glyph override */
  centerGlyph?: string;
  /** Optional dark canvas backdrop regardless of site theme */
  sanctumDark?: boolean;
  /** Accessible label */
  ariaLabel?: string;
  /** Optional className on wrapper container */
  className?: string;
  /** Callback fired on canvas tap/click */
  onInteract?: (coords: { nx: number; ny: number }) => void;
}

export interface SacredPatternMetadata {
  id: SacredPatternId;
  title: string;
  sanskrit: string;
  tradition: string;
  description: string;
  defaultSymmetry: number;
  symmetryRange: [number, number, number]; // [min, max, step]
  symmetryLabel: string;
}

export const SACRED_PALETTES: Record<SacredPaletteId, SacredPalette> = {
  'saffron-temple': {
    id: 'saffron-temple',
    name: 'Saffron Sanctum',
    sanskritName: 'केसर मन्दिर',
    bgDark: '#16110D',
    bgLight: '#FAF6EE',
    primary: '#C8420E',
    secondary: '#E68A1E',
    gold: '#F5C451',
    glow: 'rgba(230, 138, 30, 0.34)',
    strokeSoft: 'rgba(200, 66, 14, 0.28)',
  },
  'tirumala-gold': {
    id: 'tirumala-gold',
    name: 'Tirumala Gold',
    sanskritName: 'स्वर्ण तिरुमला',
    bgDark: '#15120B',
    bgLight: '#FCF8EC',
    primary: '#B87A14',
    secondary: '#EAB308',
    gold: '#FDE047',
    glow: 'rgba(234, 179, 8, 0.34)',
    strokeSoft: 'rgba(184, 122, 20, 0.28)',
  },
  'kailasa-indigo': {
    id: 'kailasa-indigo',
    name: 'Kailasa Twilight',
    sanskritName: 'कैलास नील',
    bgDark: '#0F1320',
    bgLight: '#F4F6FB',
    primary: '#3B5BDB',
    secondary: '#7C8DF5',
    gold: '#E5C07B',
    glow: 'rgba(124, 141, 245, 0.32)',
    strokeSoft: 'rgba(59, 91, 219, 0.28)',
  },
  'vrindavan-peacock': {
    id: 'vrindavan-peacock',
    name: 'Vrindavan Peacock',
    sanskritName: 'मयूर वृन्दावन',
    bgDark: '#0D1718',
    bgLight: '#F2F9F8',
    primary: '#0F766E',
    secondary: '#14B8A6',
    gold: '#F5B841',
    glow: 'rgba(20, 184, 166, 0.3)',
    strokeSoft: 'rgba(15, 118, 110, 0.26)',
  },
  'shakti-crimson': {
    id: 'shakti-crimson',
    name: 'Shakti Kumkum',
    sanskritName: 'शक्ति कुङ्कुम',
    bgDark: '#1B0E12',
    bgLight: '#FDF4F5',
    primary: '#B91C3B',
    secondary: '#E1526F',
    gold: '#F6C453',
    glow: 'rgba(225, 82, 111, 0.34)',
    strokeSoft: 'rgba(185, 28, 59, 0.28)',
  },
};

export const SACRED_PALETTE_LIST: SacredPalette[] = Object.values(SACRED_PALETTES);

export const SACRED_PATTERN_LIST: SacredPatternMetadata[] = [
  {
    id: 'padma-mandala',
    title: 'Dynamic Padma Mandala',
    sanskrit: 'पद्म मण्डल',
    tradition: 'Vedic Lotus Geometry',
    description:
      'Multi-layered concentric lotus petals, golden harmonic spokes, and rotating sacred rings blooming live with bass, vocal mid-tones, and temple bell shimmer.',
    defaultSymmetry: 16,
    symmetryRange: [8, 32, 4],
    symmetryLabel: 'Lotus Petals',
  },
  {
    id: 'sri-yantra',
    title: 'Sri Chakra Yantra',
    sanskrit: 'श्रीचक्र यन्त्र',
    tradition: 'Shakti-Shiva Navayoni',
    description:
      'Sacred Bhupura temple gates framing counter-rotating 16-petal and 8-petal lotuses around nine interlocking Shiva and Shakti triangles anchored on the central Bindu.',
    defaultSymmetry: 16,
    symmetryRange: [8, 24, 4],
    symmetryLabel: 'Outer Petals',
  },
  {
    id: 'nada-om',
    title: 'Pranava Om Resonance',
    sanskrit: 'प्रणव ॐ नाद',
    tradition: 'Nada Brahma Vibration',
    description:
      'Luminous sculptural Om centerpiece radiating live circular audio waveforms, orbiting harmonic mantra beads, and a shimmering Chandrabindu crest.',
    defaultSymmetry: 12,
    symmetryRange: [6, 24, 2],
    symmetryLabel: 'Nada Orbs',
  },
  {
    id: 'chakra-lotus',
    title: 'Sapta Chakra Lotus',
    sanskrit: 'सप्त चक्र पद्म',
    tradition: 'Kundalini & Nadis',
    description:
      'Interactive seven-chakra lotus mandala with selectable energy centers from Muladhara to Sahasrara, breathing with harmonic breath waves and subtle Ida-Pingala orbits.',
    defaultSymmetry: 12,
    symmetryRange: [4, 24, 2],
    symmetryLabel: 'Chakra Petals',
  },
  {
    id: 'sacred-kolam',
    title: 'Temple Pulli Kolam',
    sanskrit: 'पुल्लि कोलम्',
    tradition: 'South Indian Sacred Lattice',
    description:
      'Traditional sacred dot-matrix lattice woven with continuous curving infinity loops that illuminate along rhythmic percussion beats and melodic phrases.',
    defaultSymmetry: 12,
    symmetryRange: [6, 20, 2],
    symmetryLabel: 'Lattice Symmetry',
  },
];

export interface ChakraSpec {
  id: string;
  name: string;
  sanskrit: string;
  bija: string;
  petals: number;
  color: string;
  accent: string;
}

export const SEVEN_CHAKRAS: ChakraSpec[] = [
  { id: 'muladhara', name: 'Muladhara', sanskrit: 'मूलाधार', bija: 'लं', petals: 4, color: '#DC2626', accent: '#F87171' },
  { id: 'svadhishthana', name: 'Svadhishthana', sanskrit: 'स्वाधिष्ठान', bija: 'वं', petals: 6, color: '#EA580C', accent: '#FB923C' },
  { id: 'manipura', name: 'Manipura', sanskrit: 'मणिपुर', bija: 'रं', petals: 10, color: '#D97706', accent: '#FBBF24' },
  { id: 'anahata', name: 'Anahata', sanskrit: 'अनाहत', bija: 'यं', petals: 12, color: '#15803D', accent: '#4ADE80' },
  { id: 'vishuddha', name: 'Vishuddha', sanskrit: 'विशुद्ध', bija: 'हं', petals: 16, color: '#0284C7', accent: '#38BDF8' },
  { id: 'ajna', name: 'Ajna', sanskrit: 'आज्ञा', bija: 'ॐ', petals: 2, color: '#4F46E5', accent: '#818CF8' },
  { id: 'sahasrara', name: 'Sahasrara', sanskrit: 'सहस्रार', bija: 'ॐ', petals: 24, color: '#9333EA', accent: '#E879F9' },
];
