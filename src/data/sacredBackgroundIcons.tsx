import type {
  BackgroundMotifId,
  SacredBackgroundIntensity,
  SacredBgSelection,
  SacredIconCategory,
} from '../types';

export interface SacredBackgroundIconDef {
  id: string;
  name: string;
  sanskrit: string;
  deity: string;
  category: SacredIconCategory;
  meaning: string;
}

export const SACRED_BACKGROUND_ICONS: SacredBackgroundIconDef[] = [
  // === WEAPONS (AYUDHAS) ===
  {
    id: 'trishul',
    name: 'Trishul & Damaru',
    sanskrit: 'त्रिशूल एवं डमरू',
    deity: 'Lord Shiva',
    category: 'weapons',
    meaning: 'Mastery over creation, preservation & transformation; cosmic rhythm',
  },
  {
    id: 'chakra',
    name: 'Sudarshana Chakra',
    sanskrit: 'सुदर्शन चक्र',
    deity: 'Lord Vishnu & Krishna',
    category: 'weapons',
    meaning: 'Auspicious wheel of dharma protecting righteousness across worlds',
  },
  {
    id: 'vel',
    name: 'Shakti Vel',
    sanskrit: 'शक्ति वेल्',
    deity: 'Lord Murugan',
    category: 'weapons',
    meaning: 'Divine spear of supreme wisdom piercing ignorance and fear',
  },
  {
    id: 'gada',
    name: 'Vajra Gada',
    sanskrit: 'वज्र गदा',
    deity: 'Lord Hanuman & Vishnu',
    category: 'weapons',
    meaning: 'Unshakeable strength, fearless bhakti, and dharmic sovereignty',
  },
  {
    id: 'kodanda',
    name: 'Kodanda Bow & Arrow',
    sanskrit: 'कोदण्ड धनुष',
    deity: 'Lord Rama',
    category: 'weapons',
    meaning: 'Precision of truth, righteous focus, and protection of devotees',
  },
  {
    id: 'ankusha',
    name: 'Ankusha & Pasha',
    sanskrit: 'अङ्कुश एवं पाश',
    deity: 'Lord Ganesha',
    category: 'weapons',
    meaning: 'Guiding the mind toward auspiciousness and removing obstacles',
  },
  {
    id: 'khadga',
    name: 'Shakti Khadga',
    sanskrit: 'शक्ति खड्ग',
    deity: 'Maa Durga & Devi',
    category: 'weapons',
    meaning: 'Luminous sword of discernment cutting away negativity and ego',
  },
  {
    id: 'veena',
    name: 'Kacchapi Veena',
    sanskrit: 'कच्छपी वीणा',
    deity: 'Maa Saraswati',
    category: 'weapons',
    meaning: 'Sacred instrument of Nada Brahma, Vedic wisdom, and sacred art',
  },
  {
    id: 'shankha',
    name: 'Panchajanya Shankha',
    sanskrit: 'पाञ्चजन्य शङ्ख',
    deity: 'Lord Vishnu & Krishna',
    category: 'weapons',
    meaning: 'Auspicious right-whorled conch sounding the primordial Om',
  },

  // === SACRED TILAKS ===
  {
    id: 'tripundra',
    name: 'Shaiva Tripundra',
    sanskrit: 'त्रिपुण्ड्र विभूति',
    deity: 'Lord Shiva',
    category: 'tilaks',
    meaning: 'Three horizontal bhasma lines with bindu representing Shiva Shakti',
  },
  {
    id: 'urdhva-pundra',
    name: 'Vaishnava Namam',
    sanskrit: 'ऊर्ध्वपुण्ड्र तिलक',
    deity: 'Lord Vishnu & Venkateswara',
    category: 'tilaks',
    meaning: 'Sacred lotus-foot Urdhva Pundra with vermilion Srichurnam flame',
  },
  {
    id: 'shakti-bindu',
    name: 'Shakti Kumkum Bindu',
    sanskrit: 'कुङ्कुम बिन्दु',
    deity: 'Maa Devi & Lakshmi',
    category: 'tilaks',
    meaning: 'Radiant vermilion bindu & crescent invoking auspicious grace',
  },
  {
    id: 'gopichandan',
    name: 'Gopichandan & Tulasi',
    sanskrit: 'गोपीचन्दन तिलक',
    deity: 'Lord Krishna',
    category: 'tilaks',
    meaning: 'Twin sandalwood strokes resting on a sacred Tulasi leaf base',
  },
  {
    id: 'surya-tilak',
    name: 'Surya Tejas Tilak',
    sanskrit: 'सूर्य तिलक',
    deity: 'Surya Dev & Lord Rama',
    category: 'tilaks',
    meaning: 'Solar crest of vitality, clarity, and royal dharmic radiance',
  },
  {
    id: 'ganapati-tilak',
    name: 'Ganapati Sindoor Crest',
    sanskrit: 'सिन्दूर स्वस्तिक',
    deity: 'Lord Ganesha',
    category: 'tilaks',
    meaning: 'Auspicious sindoor forehead emblem invoking Mangala & Siddhi',
  },

  // === DIVINE VAHANAS ===
  {
    id: 'nandi',
    name: 'Nandi (Sacred Bull)',
    sanskrit: 'नन्दी वाहन',
    deity: 'Lord Shiva',
    category: 'vahanas',
    meaning: 'Steadfast dharma, silent devotion, and guardian of Kailash',
  },
  {
    id: 'garuda',
    name: 'Garuda (Divine Eagle)',
    sanskrit: 'गरुड वाहन',
    deity: 'Lord Vishnu & Venkateswara',
    category: 'vahanas',
    meaning: 'Swift wings of Vedic hymns carrying supreme devotion',
  },
  {
    id: 'mayura',
    name: 'Mayura (Divine Peacock)',
    sanskrit: 'मयूर वाहन',
    deity: 'Lord Murugan',
    category: 'vahanas',
    meaning: 'Radiant splendor triumphing over pride and illusion',
  },
  {
    id: 'simha',
    name: 'Simha (Sacred Lion)',
    sanskrit: 'सिंह वाहन',
    deity: 'Maa Durga & Narasimha',
    category: 'vahanas',
    meaning: 'Fearless courage, sovereign strength, and protective grace',
  },
  {
    id: 'hamsa',
    name: 'Hamsa (Sacred Swan)',
    sanskrit: 'हंस वाहन',
    deity: 'Maa Saraswati',
    category: 'vahanas',
    meaning: 'Pure viveka (discernment) separating eternal truth from illusion',
  },
  {
    id: 'mushika',
    name: 'Mushika (Devoted Mount)',
    sanskrit: 'मूषिक वाहन',
    deity: 'Lord Ganesha',
    category: 'vahanas',
    meaning: 'Humility and mastery over restless desires of the senses',
  },
  {
    id: 'gaja',
    name: 'Gaja (Sacred Elephant)',
    sanskrit: 'गज लक्ष्मी वाहन',
    deity: 'Maa Lakshmi',
    category: 'vahanas',
    meaning: 'Abundance, royal wisdom, serenity, and auspicious prosperity',
  },
  {
    id: 'ashva',
    name: 'Sapta Ashva (Solar Steed)',
    sanskrit: 'सप्त अश्व वाहन',
    deity: 'Surya Dev',
    category: 'vahanas',
    meaning: 'Seven rays of dawn driving the chariot of cosmic light',
  },
  {
    id: 'vyaghra',
    name: 'Vyaghra (Sacred Tiger)',
    sanskrit: 'व्याघ्र वाहन',
    deity: 'Lord Ayyappa & Maa Durga',
    category: 'vahanas',
    meaning: 'Fearless vigilance, royal power, and mastery over untamed instincts',
  },
];

export const SACRED_ICON_BY_ID: Record<string, SacredBackgroundIconDef> =
  Object.fromEntries(SACRED_BACKGROUND_ICONS.map((item) => [item.id, item]));

export const DEFAULT_SACRED_BG_SELECTION: SacredBgSelection = {
  preset: 'all',
  selectedIconIds: ['trishul', 'chakra', 'tripundra', 'urdhva-pundra', 'nandi', 'mayura'],
  intensity: 'medium',
};

const SACRED_BG_STORAGE_KEY = 'onlydevotional9_sacred_bg_selection_v2';
const LEGACY_MOTIF_STORAGE_KEY = 'onlydevotional9_bg_motif_v1';

export function getPresetDefaultIconIds(preset: BackgroundMotifId): string[] {
  switch (preset) {
    case 'weapons':
      return ['trishul', 'chakra', 'vel', 'gada', 'kodanda'];
    case 'tilaks':
      return ['tripundra', 'urdhva-pundra', 'shakti-bindu', 'gopichandan'];
    case 'vahanas':
      return ['nandi', 'garuda', 'mayura', 'hamsa', 'simha'];
    case 'none':
      return [];
    case 'all':
    default:
      return ['trishul', 'chakra', 'tripundra', 'urdhva-pundra', 'nandi', 'mayura'];
  }
}

export function getSavedSacredBgSelection(): SacredBgSelection {
  if (typeof window === 'undefined') return DEFAULT_SACRED_BG_SELECTION;
  try {
    const raw = localStorage.getItem(SACRED_BG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SacredBgSelection>;
      const validIds = Array.isArray(parsed.selectedIconIds)
        ? parsed.selectedIconIds.filter((id) => typeof id === 'string' && Boolean(SACRED_ICON_BY_ID[id]))
        : DEFAULT_SACRED_BG_SELECTION.selectedIconIds;
      const preset: BackgroundMotifId =
        parsed.preset === 'all' ||
        parsed.preset === 'weapons' ||
        parsed.preset === 'tilaks' ||
        parsed.preset === 'vahanas' ||
        parsed.preset === 'custom' ||
        parsed.preset === 'none'
          ? parsed.preset
          : 'all';
      const intensity: SacredBackgroundIntensity =
        parsed.intensity === 'subtle' || parsed.intensity === 'medium' || parsed.intensity === 'bold'
          ? parsed.intensity
          : 'medium';
      return {
        preset,
        selectedIconIds: preset === 'none' ? [] : validIds,
        intensity,
      };
    }
    const legacy = localStorage.getItem(LEGACY_MOTIF_STORAGE_KEY) as BackgroundMotifId | null;
    if (legacy && ['all', 'weapons', 'tilaks', 'vahanas', 'none'].includes(legacy)) {
      return {
        preset: legacy,
        selectedIconIds: getPresetDefaultIconIds(legacy),
        intensity: 'medium',
      };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_SACRED_BG_SELECTION;
}

export function saveSacredBgSelection(selection: SacredBgSelection): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SACRED_BG_STORAGE_KEY, JSON.stringify(selection));
  } catch {
    // ignore storage errors
  }
}

export function getActiveSacredIcons(selection: SacredBgSelection): SacredBackgroundIconDef[] {
  if (selection.preset === 'none') return [];
  const ids =
    selection.selectedIconIds.length > 0
      ? selection.selectedIconIds
      : getPresetDefaultIconIds(selection.preset);
  return ids
    .map((id) => SACRED_ICON_BY_ID[id])
    .filter((item): item is SacredBackgroundIconDef => Boolean(item));
}

export function getSacredHeaderSummary(selection: SacredBgSelection): {
  primaryIcon: SacredBackgroundIconDef | null;
  activeIcons: SacredBackgroundIconDef[];
  label: string;
  sublabel: string;
} {
  if (selection.preset === 'none') {
    return {
      primaryIcon: null,
      activeIcons: [],
      label: 'Plain Parchment',
      sublabel: 'Minimal Background',
    };
  }
  const activeIcons = getActiveSacredIcons(selection);
  if (activeIcons.length === 0) {
    return {
      primaryIcon: null,
      activeIcons: [],
      label: 'Plain Parchment',
      sublabel: 'No Sacred Motifs',
    };
  }
  if (activeIcons.length === 1) {
    const only = activeIcons[0];
    return {
      primaryIcon: only,
      activeIcons,
      label: only.name,
      sublabel: only.deity,
    };
  }
  if (selection.preset === 'all') {
    return {
      primaryIcon: activeIcons[0],
      activeIcons,
      label: 'Sacred Sanctuary',
      sublabel: 'Ayudhas · Tilaks · Vahanas',
    };
  }
  if (selection.preset === 'weapons') {
    return {
      primaryIcon: activeIcons[0],
      activeIcons,
      label: 'Divine Ayudhas',
      sublabel: `${activeIcons.length} Sacred Weapons`,
    };
  }
  if (selection.preset === 'tilaks') {
    return {
      primaryIcon: activeIcons[0],
      activeIcons,
      label: 'Sacred Tilaks',
      sublabel: `${activeIcons.length} Sacred Tilaks`,
    };
  }
  if (selection.preset === 'vahanas') {
    return {
      primaryIcon: activeIcons[0],
      activeIcons,
      label: 'Divine Vahanas',
      sublabel: `${activeIcons.length} Divine Vahanas`,
    };
  }
  // Custom multi-select
  const previewNames = activeIcons.slice(0, 2).map((i) => i.name.split(' (')[0]);
  const extra = activeIcons.length > 2 ? ` +${activeIcons.length - 2}` : '';
  return {
    primaryIcon: activeIcons[0],
    activeIcons,
    label: `${previewNames.join(' · ')}${extra}`,
    sublabel: activeIcons.length === 2 ? 'Custom Sacred Pair' : `${activeIcons.length} Selected Sacred Icons`,
  };
}

/**
 * Crisp inline SVG artwork for all 22 Hindu Gods' Weapons (Ayudhas),
 * Sacred Tilaks, and Divine Vahanas — scales cleanly from 16px header emblems
 * up to 260px architectural page watermarks.
 */
export function SacredEmblemSvg({
  id,
  className = 'w-5 h-5',
  strokeWidth = 1.75,
}: {
  id: string;
  className?: string;
  strokeWidth?: number;
}) {
  const props = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (id) {
    // === WEAPONS ===
    case 'trishul':
      return (
        <svg {...props}>
          <path d="M32 6v52" strokeWidth={strokeWidth * 1.2} />
          <path d="M32 4l-4.2 9.5h8.4L32 4z" fill="currentColor" fillOpacity="0.2" />
          {/* Curved outer prongs with flared tips */}
          <path d="M15 13c-1 13.5 5.5 20.5 17 20.5s18-7 17-20.5" strokeWidth={strokeWidth * 1.05} />
          <path d="M15 13l-3.5 4.8M49 13l3.5 4.8" />
          <path d="M26 33.5h12" />
          {/* Authentic hourglass Damaru tied at shaft */}
          <path
            d="M22 40l20 8-20 8V40z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M42 40v16" />
          <path d="M22 40l20 16M42 40L22 56" />
          <circle cx="18" cy="48" r="1.7" fill="currentColor" />
          <circle cx="46" cy="48" r="1.7" fill="currentColor" />
        </svg>
      );
    case 'chakra':
      return (
        <svg {...props}>
          <circle cx="32" cy="32" r="22" strokeDasharray="4 3" strokeOpacity="0.7" />
          <circle cx="32" cy="32" r="15.5" fill="currentColor" fillOpacity="0.08" />
          <circle cx="32" cy="32" r="6.5" fill="currentColor" fillOpacity="0.16" />
          <circle cx="32" cy="32" r="2.2" fill="currentColor" />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 30} 32 32)`}>
              <path d="M32 16.5V7l4.2 6.2" fill="currentColor" fillOpacity="0.14" />
              <line x1="32" y1="22" x2="32" y2="25.5" />
            </g>
          ))}
        </svg>
      );
    case 'shankha':
      return (
        <svg {...props}>
          {/* Auspicious Dakshinavarti Conch spiral shell */}
          <path
            d="M32 8c11 0 18 8 18 18 0 12-9 21-18 30-5-5-12-11-15-19-3-9 2-20 10-25 1.6-1 3.3-4 5-4z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M24 24c4-5 12-5 15 1 2 5-1 11-7 12-5 1-9-3-8-8 1-3 4-5 7-4 2 1 3 3 2 5" />
          <path d="M23 44c5-2 11-2 16 0M26 50c4-1.5 8-1.5 12 0" strokeOpacity="0.75" />
        </svg>
      );
    case 'vel':
      return (
        <svg {...props}>
          <path d="M32 30v28" strokeWidth={strokeWidth * 1.2} />
          <path
            d="M32 5c-8.5 9-12 17-7.8 25.2L32 35l7.8-4.8C44 22 40.5 14 32 5z"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <path d="M32 12v18" strokeOpacity="0.55" />
          <circle cx="32" cy="21" r="2.2" fill="currentColor" />
          {/* Three sacred Vibhuti stripes on shaft */}
          <path d="M23 41h18M25 45.5h14M27 50h10" />
        </svg>
      );
    case 'gada':
      return (
        <svg {...props}>
          <path d="M32 7v23" strokeWidth={strokeWidth * 1.3} />
          <path d="M26 9h12M27.5 14h9M28.5 19h7" />
          <circle cx="32" cy="43" r="13.5" fill="currentColor" fillOpacity="0.14" />
          <path d="M32 29.5v27" />
          <path d="M20.5 37c7 4 16 4 23 0M20.5 49c7-4 16-4 23 0" />
          <path d="M25.5 31c-4.2 7.5-4.2 16.5 0 24M38.5 31c4.2 7.5 4.2 16.5 0 24" />
          <path d="M28 58.5h8" strokeWidth={strokeWidth * 1.15} />
        </svg>
      );
    case 'kodanda':
      return (
        <svg {...props}>
          {/* Classic double-recurve Indian Kodanda Dhanush */}
          <path
            d="M22 7c9 4.5 13 11 12.5 18-.3 4 1.8 6.5 4.5 7-2.7.5-4.8 3-4.5 7 .5 7-3.5 13.5-12.5 18"
            strokeWidth={strokeWidth * 1.25}
          />
          <path d="M22 7L14 32l8 25" strokeWidth={strokeWidth * 0.85} />
          <line x1="10" y1="32" x2="55" y2="32" strokeWidth={strokeWidth * 1.1} />
          <path d="M46 25.5L56.5 32 46 38.5l2.8-6.5L46 25.5z" fill="currentColor" fillOpacity="0.22" />
          <path d="M10 27.5l5.5 4.5-5.5 4.5" />
        </svg>
      );
    case 'ankusha':
      return (
        <svg {...props}>
          <path d="M21 57V15c0-5 4-8 9-8h4c6.5 0 11.5 5 11.5 11.5S40.5 30 34 30h-5" strokeWidth={strokeWidth * 1.15} />
          <path d="M21 17l-8-4.5 8-4.5" fill="currentColor" fillOpacity="0.2" />
          {/* Sacred Pasha (Noose) */}
          <path d="M38 28c5 4 7 9.5 7 15 0 8.5-6.5 14-14.5 14-5.5 0-9.5-3-9.5-7.5 0-4.2 3.5-7.2 8.5-7.2s8.5 3 8.5 7.2" />
        </svg>
      );
    case 'khadga':
      return (
        <svg {...props}>
          <path d="M14 54l10-10" strokeWidth={strokeWidth * 1.4} />
          <path d="M18 37l13 13" strokeWidth={strokeWidth * 1.25} />
          <path
            d="M26 42L50 11c2.5-3.2 5.2-4 6.4-2.8s.2 4.2-2.6 7.5L31 46"
            fill="currentColor"
            fillOpacity="0.16"
          />
          <circle cx="12.5" cy="55.5" r="2.6" fill="currentColor" />
          <path d="M33 33l14-16" strokeOpacity="0.6" />
        </svg>
      );
    case 'veena':
      return (
        <svg {...props}>
          <circle cx="19" cy="46" r="10.5" fill="currentColor" fillOpacity="0.14" />
          <circle cx="19" cy="46" r="3.5" />
          <circle cx="44" cy="26" r="5.5" fill="currentColor" fillOpacity="0.12" />
          <path d="M26.5 38.5L49 15" strokeWidth={strokeWidth * 1.3} />
          <path d="M49 15c4-4 7.5-3.8 8.2-.8.7 3-2.2 6-5.6 5.6" />
          <path d="M31 33.5l3.5 3.5M36.5 28l3.5 3.5M42 22.5l3.5 3.5" />
        </svg>
      );

    // === SACRED TILAKS ===
    case 'tripundra':
      return (
        <svg {...props}>
          <path d="M9 19c15-4.5 31-4.5 46 0" strokeWidth={strokeWidth * 1.5} />
          <path d="M7 32c16.5-4.5 33.5-4.5 50 0" strokeWidth={strokeWidth * 1.5} />
          <path d="M9 45c15-4.5 31-4.5 46 0" strokeWidth={strokeWidth * 1.5} />
          <circle cx="32" cy="32" r="6" fill="currentColor" fillOpacity="0.28" />
          <circle cx="32" cy="32" r="2.4" fill="currentColor" />
        </svg>
      );
    case 'urdhva-pundra':
      return (
        <svg {...props}>
          <path d="M16 9v26c0 10.5 7 17.5 16 17.5s16-7 16-17.5V9" strokeWidth={strokeWidth * 1.75} />
          <path d="M32 13v27" strokeWidth={strokeWidth * 1.3} />
          <path
            d="M32 39.5c-4.2 0-6.2 4.8 0 10.5 6.2-5.7 4.2-10.5 0-10.5z"
            fill="currentColor"
            fillOpacity="0.34"
          />
          <path d="M24 56c5 2.5 11 2.5 16 0" />
        </svg>
      );
    case 'shakti-bindu':
      return (
        <svg {...props}>
          <circle cx="32" cy="23" r="8.5" fill="currentColor" fillOpacity="0.26" />
          <circle cx="32" cy="23" r="3.4" fill="currentColor" />
          <path d="M15 37c7.5 8.5 26.5 8.5 34 0" strokeWidth={strokeWidth * 1.35} />
          <path d="M22 46.5c5.5 4.2 14.5 4.2 20 0" />
          <path d="M32 7v5M32 52v5" />
        </svg>
      );
    case 'gopichandan':
      return (
        <svg {...props}>
          <path d="M24 9v29M40 9v29" strokeWidth={strokeWidth * 1.5} />
          <path d="M24 38c0 4 4 6 8 6s8-2 8-6" />
          <path
            d="M32 44c-6.5 4-7.5 10.5 0 14.5 7.5-4 6.5-10.5 0-14.5z"
            fill="currentColor"
            fillOpacity="0.24"
          />
          <path d="M32 45v12.5" />
        </svg>
      );
    case 'surya-tilak':
      return (
        <svg {...props}>
          <circle cx="32" cy="25" r="9" fill="currentColor" fillOpacity="0.2" />
          <circle cx="32" cy="25" r="3.5" fill="currentColor" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="32"
              y1={i % 2 === 0 ? '7' : '10'}
              x2="32"
              y2="13"
              transform={`rotate(${i * 30} 32 25)`}
            />
          ))}
          <path d="M27 38c3 12 7 12 10 0" strokeWidth={strokeWidth * 1.25} />
          <path d="M32 39v15" />
        </svg>
      );
    case 'ganapati-tilak':
      return (
        <svg {...props}>
          <path d="M32 10v44M10 32h44" strokeWidth={strokeWidth * 1.45} />
          <path d="M32 10h14M54 32v14M32 54H18M10 32V18" strokeWidth={strokeWidth * 1.45} />
          <circle cx="21" cy="21" r="2.3" fill="currentColor" />
          <circle cx="43" cy="21" r="2.3" fill="currentColor" />
          <circle cx="21" cy="43" r="2.3" fill="currentColor" />
          <circle cx="43" cy="43" r="2.3" fill="currentColor" />
        </svg>
      );

    // === DIVINE VAHANAS (Refined, unmistakable temple-relief silhouettes) ===
    case 'nandi':
      return (
        <svg {...props}>
          {/* Seated Temple Nandi with Sacred Hump, Curved Horns, Bell Garland & Folded Legs */}
          <path d="M8 52h48" strokeWidth={strokeWidth * 0.95} />
          <path
            d="M14 52c-2.5-6-1.5-15 5-19 3.5-2.2 7.5-2.5 11-.8 2.2-5 6.8-8.2 12-7.5 3.5.5 6.2 2.6 7.4 5.5 3.2.8 6.2 2.4 6.2 5.4s-2.4 5.2-5.6 5.2h-4.5c-1.4 4.2-4.2 8.2-7.5 11.2"
            fill="currentColor"
            fillOpacity="0.1"
          />
          {/* Prominent Sacred Bull Hump */}
          <path d="M27 31c1.8-5.5 6.2-7.5 9.8-5.5" strokeWidth={strokeWidth * 1.1} />
          {/* Curved Lyre Horns */}
          <path d="M46 24.5c1.5-5.5 5.5-8.5 9-8.5M43 24c-1-4.8-4-7.5-7.5-7.5" strokeWidth={strokeWidth * 1.2} />
          {/* Folded Front Leg & Temple Bell Necklace */}
          <path d="M22 52c3.5-6.5 9-9.5 16.5-8.5" />
          <path d="M38 33c3 3.5 7.5 3.8 10 1.2" strokeDasharray="2 2" />
          <circle cx="43.5" cy="36.8" r="1.4" fill="currentColor" />
          <circle cx="49.5" cy="30.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'garuda':
      return (
        <svg {...props}>
          {/* Outstretched Divine Eagle Wings, Crowned Head & Talon Crest */}
          <path
            d="M32 41C21 29 11 19 4 17c4 7.5 11 11.5 18 14.5-7 1-13 3.5-16 7.5 7 1.2 15.5 1 22-1.2"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <path
            d="M32 41c11-12 21-22 28-24-4 7.5-11 11.5-18 14.5 7 1 13 3.5 16 7.5-7 1.2-15.5 1-22-1.2"
            fill="currentColor"
            fillOpacity="0.1"
          />
          {/* Garuda Crowned Head & Curved Beak */}
          <path d="M28 24l4-7 4 7" fill="currentColor" fillOpacity="0.2" />
          <circle cx="32" cy="32" r="5.5" fill="currentColor" fillOpacity="0.14" />
          <path d="M32 37.5v13.5M26 51h12M28 45l-4 4M36 45l4 4" />
        </svg>
      );
    case 'mayura':
      return (
        <svg {...props}>
          {/* Fanned 7-Plume Peacock Tail with Iridescent Eyes & Graceful Neck Crest */}
          {[-54, -36, -18, 0, 18, 36, 54].map((deg, idx) => (
            <g key={idx} transform={`rotate(${deg} 32 46)`}>
              <line x1="32" y1="42" x2="32" y2="15" strokeWidth={strokeWidth * 0.8} />
              <circle cx="32" cy="12" r="3.4" fill="currentColor" fillOpacity="0.16" />
              <circle cx="32" cy="12" r="1.2" fill="currentColor" />
            </g>
          ))}
          <path
            d="M23 47c4-6 14-6 18 0 2 3.2 0 6.5-4.5 6.5h-9C23 53.5 21 50.2 23 47z"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <path d="M32 42.5c0-6.5 3.5-10 6-10 2.2 0 3.2 2 2 4.2" strokeWidth={strokeWidth * 1.15} />
          <path d="M39.5 34.5l3.5 1-3 2" />
        </svg>
      );
    case 'simha':
      return (
        <svg {...props}>
          {/* Regal Lion Mane & Face */}
          <path
            d="M32 9l4 4 5.5-2 2 5.5 5.5 1.5-1 5.5 4.5 4-3.5 4.5 2.5 5-5 2.5.5 5.5-5.5 1-2.5 5-5.5-1.5-5 3.5-5-3.5-5.5 1.5-2.5-5-5.5-1 .5-5.5-5-2.5 2.5-5-3.5-4.5 4.5-4-1-5.5 5.5-1.5 2-5.5 5.5 2 4-4z"
            fill="currentColor"
            fillOpacity="0.1"
            strokeWidth={strokeWidth * 0.85}
          />
          <circle cx="32" cy="31" r="11.5" fill="currentColor" fillOpacity="0.12" />
          <circle cx="27" cy="29" r="1.7" fill="currentColor" />
          <circle cx="37" cy="29" r="1.7" fill="currentColor" />
          <path d="M29 34h6l-3 3.2L29 34z" fill="currentColor" />
          <path d="M26 40c3 2.8 9 2.8 12 0" />
        </svg>
      );
    case 'vyaghra':
      return (
        <svg {...props}>
          {/* Sacred Tiger (Ayyappa / Durga Vahana) with Forehead Stripes */}
          <path
            d="M17 20l-5-7 10 2c3-1.5 6.5-2 10-2s7 .5 10 2l10-2-5 7c3 4 4.5 9 4.5 14 0 10.5-8.8 18-19.5 18S12.5 44.5 12.5 34c0-5 1.5-10 4.5-14z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          {/* Characteristic Tiger Stripes */}
          <path d="M28 16h8M26 20h12M15 31h6M43 31h6M16 36h5M43 36h5" strokeWidth={strokeWidth * 1.05} />
          <circle cx="25.5" cy="28" r="1.7" fill="currentColor" />
          <circle cx="38.5" cy="28" r="1.7" fill="currentColor" />
          <path d="M28.5 35.5h7L32 39l-3.5-3.5z" fill="currentColor" />
          <path d="M25.5 43c3 2.8 10 2.8 13 0" />
        </svg>
      );
    case 'hamsa':
      return (
        <svg {...props}>
          {/* Graceful Saraswati Swan gliding on Lotus Waters */}
          <path
            d="M13 47c6-12.5 23-14.5 36-6 4 2.8 4 9-2.5 10H19.5c-6 0-8-2-6.5-4z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path
            d="M22 43c-3.5-10.5-2-25 6.5-29 5-2.2 9.5 1.2 8.2 6.2-1 3.2-4.2 4.2-6.2 3.2"
            strokeWidth={strokeWidth * 1.2}
          />
          <path d="M35.5 19.5l6.5 2-5.5 3.2" fill="currentColor" fillOpacity="0.2" />
          <circle cx="32.5" cy="18.5" r="1.2" fill="currentColor" />
          <path d="M24 43c8.5-5.5 18-5.5 25-2" />
          <path d="M9 56c8-2.2 16 2.2 24 0s16-2.2 22 0" strokeOpacity="0.65" />
        </svg>
      );
    case 'mushika':
      return (
        <svg {...props}>
          {/* Devoted Mushika holding Sacred Modak */}
          <path
            d="M16 46c0-10.5 9-18.5 20.5-18.5 9.2 0 16.5 6 18.5 14.5 1 3-1 5-4 5H20c-3 0-4-1-4-1z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <circle cx="42" cy="23.5" r="5.2" fill="currentColor" fillOpacity="0.14" />
          <circle cx="47.5" cy="36.5" r="1.5" fill="currentColor" />
          {/* Curled Tail */}
          <path d="M16 44c-5.5 0-8.5-3.2-8.5-7.5 0-4 3-6.5 6.5-6.5" />
          <path d="M55 41l4.5-1.2M55 44.5l4.5 1.2" />
          <path d="M11 52h42" strokeWidth={strokeWidth * 0.9} />
        </svg>
      );
    case 'gaja':
      return (
        <svg {...props}>
          {/* Royal Temple Elephant (Airavata / Gaja Lakshmi) */}
          <path
            d="M14 50V30c0-10.5 8.5-17.5 19-17.5s16.5 7 16.5 17.5v10c0 6 3 9 6 8 2.2-1 2.2-4 0-5.2"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M22 24.5c-4.5 2.2-6.5 7.5-5.5 13.5 1 5.2 5.2 7.2 9.5 6" fill="currentColor" fillOpacity="0.18" />
          {/* Decorative Temple Saddle Cloth */}
          <path d="M19 19c4 3 10 3 14 0v8c-4 2-10 2-14 0v-8z" fill="currentColor" fillOpacity="0.16" />
          <path d="M14 50h10.5v-9h10v9H45" />
          {/* Ivory Tusk */}
          <path d="M44 36.5c3.5 2.2 5.8 4.2 9 3" strokeWidth={strokeWidth * 1.15} />
          <circle cx="42.5" cy="26.5" r="1.6" fill="currentColor" />
        </svg>
      );
    case 'ashva':
      return (
        <svg {...props}>
          {/* Surya Solar Chariot Steed & Sun Wheel */}
          <path
            d="M14 52c4-14.5 10.5-24.5 18.5-30.5l10-8 8.5 6.5-4.2 8.2c-5 2-8.2 6-8.2 12.2V52"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M32.5 21.5c-6.2 0-12.5 4.2-15.5 10.5" />
          <path d="M36 15.5c-3.5-4-8.5-5-13.5-4M32 20.5c-4-3-9.5-3-13.5-1" />
          <circle cx="42.5" cy="19.5" r="1.5" fill="currentColor" />
          <circle cx="20" cy="46" r="7.5" fill="currentColor" fillOpacity="0.1" />
          <circle cx="20" cy="46" r="2" fill="currentColor" />
          <path d="M10 55h44" strokeWidth={strokeWidth * 0.9} />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="32" cy="32" r="20" />
          <circle cx="32" cy="32" r="7" />
        </svg>
      );
  }
}
