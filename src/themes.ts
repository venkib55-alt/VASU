import type { LanguageCode } from './i18n/translations';
import type { BackgroundMotifId } from './types';

export type ThemeColorId =
  | 'saffron'
  | 'peacock'
  | 'tulsi'
  | 'lotus'
  | 'royal'
  | 'marigold'
  | 'kailash'
  | 'surya'
  | 'vaikuntha'
  | 'sandalwood';

export interface ThemeColorOption {
  id: ThemeColorId;
  label: string;
  sanskritHint: string;
  swatch: string;
  darkSwatch: string;
  pageBg: string;
}

export const THEME_COLOR_OPTIONS: ThemeColorOption[] = [
  {
    id: 'saffron',
    label: 'Sacred Saffron',
    sanskritHint: 'भगवा · Agni',
    swatch: '#B53708',
    darkSwatch: '#E06A3B',
    pageBg: '#F9F6F0',
  },
  {
    id: 'peacock',
    label: 'Vrindavan Peacock',
    sanskritHint: 'मयूर · Krishna',
    swatch: '#0E5A7A',
    darkSwatch: '#38BDF8',
    pageBg: '#F3F7FA',
  },
  {
    id: 'tulsi',
    label: 'Tulsi Forest',
    sanskritHint: 'तुलसी · Shanti',
    swatch: '#166534',
    darkSwatch: '#4ADE80',
    pageBg: '#F3F8F4',
  },
  {
    id: 'lotus',
    label: 'Kumkum Lotus',
    sanskritHint: 'कमल · Devi',
    swatch: '#A61E4D',
    darkSwatch: '#F472B6',
    pageBg: '#FBF4F6',
  },
  {
    id: 'royal',
    label: 'Kashi Indigo',
    sanskritHint: 'नीलकण्ठ · Dhyana',
    swatch: '#6B21A8',
    darkSwatch: '#C084FC',
    pageBg: '#F7F4FB',
  },
  {
    id: 'marigold',
    label: 'Temple Marigold',
    sanskritHint: 'स्वर्ण · Aarti',
    swatch: '#B45309',
    darkSwatch: '#FBBF24',
    pageBg: '#FDF8EE',
  },
  {
    id: 'kailash',
    label: 'Kailash Vibhuti',
    sanskritHint: 'विभूति · Shiva',
    swatch: '#334155',
    darkSwatch: '#94A3B8',
    pageBg: '#F4F6F9',
  },
  {
    id: 'surya',
    label: 'Surya Sindoor',
    sanskritHint: 'सूर्य · Tejas',
    swatch: '#9F1239',
    darkSwatch: '#FB7185',
    pageBg: '#FCF4F4',
  },
  {
    id: 'vaikuntha',
    label: 'Vaikuntha Sapphire',
    sanskritHint: 'वैकुण्ठ · Vishnu',
    swatch: '#1D4ED8',
    darkSwatch: '#60A5FA',
    pageBg: '#F2F5FC',
  },
  {
    id: 'sandalwood',
    label: 'Chandan Bronze',
    sanskritHint: 'चन्दन · Temple',
    swatch: '#78350F',
    darkSwatch: '#F59E0B',
    pageBg: '#FAF5EE',
  },
];

export const VALID_THEME_COLORS = new Set<ThemeColorId>(
  THEME_COLOR_OPTIONS.map((opt) => opt.id)
);

const THEME_LABELS_BY_LANG: Partial<
  Record<LanguageCode, Partial<Record<ThemeColorId, string>>>
> = {
  hi: {
    saffron: 'भगवा (केसरिया)',
    peacock: 'वृंदावन मयूर',
    tulsi: 'तुलसी वन',
    lotus: 'कुमकुम कमल',
    royal: 'काशी नीलकण्ठ',
    marigold: 'मंदिर गेंदा',
    kailash: 'कैलाश विभूति',
    surya: 'सूर्य सिन्दूर',
    vaikuntha: 'वैकुण्ठ नीलम',
    sandalwood: 'चन्दन कांस्य',
  },
  te: {
    saffron: 'కుంకుమ కాషాయం',
    peacock: 'బృందావన మయూరం',
    tulsi: 'తులసి వనం',
    lotus: 'పద్మ కుంకుమ',
    royal: 'కాశీ నీలకంఠం',
    marigold: 'బంతిపూల స్వర్ణం',
    kailash: 'కైలాస విభూతి',
    surya: 'సూర్య సింధూరం',
    vaikuntha: 'వైకుంఠ నీలం',
    sandalwood: 'చందన కాంస్యం',
  },
  ta: {
    saffron: 'குங்குமம்',
    peacock: 'மயில் நீலம்',
    tulsi: 'துளசி பச்சை',
    lotus: 'தாமரை',
    royal: 'காசி ஊதா',
    marigold: 'தங்கம்',
    kailash: 'கைலாய விபூதி',
    surya: 'சூரிய சிந்தூரம்',
    vaikuntha: 'வைகுண்ட நீலம்',
    sandalwood: 'சந்தனம்',
  },
};

export function getThemeLabel(themeId: ThemeColorId, lang: LanguageCode): string {
  const localized = THEME_LABELS_BY_LANG[lang]?.[themeId];
  if (localized) return localized;
  return THEME_COLOR_OPTIONS.find((opt) => opt.id === themeId)?.label || 'Sacred Saffron';
}

export interface SacredBackgroundMotifOption {
  id: BackgroundMotifId;
  label: string;
  subtitle: string;
}

export const SACRED_MOTIF_OPTIONS: SacredBackgroundMotifOption[] = [
  {
    id: 'all',
    label: 'Sacred Sanctuary',
    subtitle: 'Weapons, Tilaks & Vahanas watermark blend',
  },
  {
    id: 'weapons',
    label: 'Divine Ayudhas',
    subtitle: 'Trishul, Sudarshana Chakra, Vel, Gada & Kodanda Bow',
  },
  {
    id: 'tilaks',
    label: 'Sacred Tilaks',
    subtitle: 'Shaiva Tripundra, Vaishnava Namam, Kumkum Bindu',
  },
  {
    id: 'vahanas',
    label: 'Divine Vahanas',
    subtitle: 'Nandi, Garuda, Mayura Peacock & Hamsa Swan',
  },
  {
    id: 'none',
    label: 'Plain Parchment',
    subtitle: 'Minimal background with zero watermark motifs',
  },
];

export const VALID_BACKGROUND_MOTIFS = new Set<BackgroundMotifId>(
  SACRED_MOTIF_OPTIONS.map((m) => m.id)
);

const MOTIF_STORAGE_KEY = 'onlydevotional9_bg_motif_v1';

export function getSavedBackgroundMotif(): BackgroundMotifId {
  if (typeof window === 'undefined') return 'all';
  try {
    const raw = localStorage.getItem(MOTIF_STORAGE_KEY) as BackgroundMotifId | null;
    if (raw && VALID_BACKGROUND_MOTIFS.has(raw)) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'all';
}

export function saveBackgroundMotif(motifId: BackgroundMotifId): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MOTIF_STORAGE_KEY, motifId);
  } catch {
    // ignore storage errors
  }
}
