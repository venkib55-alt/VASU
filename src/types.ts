export type Deity =
  | 'Shiva'
  | 'Krishna'
  | 'Rama'
  | 'Devi'
  | 'Hanuman'
  | 'Ganesha'
  | 'Vishnu'
  | 'Lakshmi'
  | 'Saraswati'
  | 'Murugan'
  | 'Ayyappa'
  | 'Surya'
  | 'Narasimha'
  | 'Venkateswara'
  | 'Dattatreya'
  | 'Kali'
  | 'Gayatri'
  | 'Annapurna'
  | 'Navagraha'
  | 'Brahma'
  | 'Parvati'
  | 'Radha'
  | 'Sita'
  | 'Shani'
  | 'Dhanvantari'
  | 'Hayagriva'
  | 'Varaha'
  | 'Vamana'
  | 'Parashurama'
  | 'Jagannath'
  | 'Vitthala'
  | 'Bhairava'
  | 'Lalita'
  | 'Meenakshi'
  | 'Ganga'
  | 'Universal';

export type BhajanCategory =
  | 'Bhajan'
  | 'Soul Lyrics'
  | 'Aarti'
  | 'Stotra'
  | 'Mantra';

export type DevotionalMood =
  // Devotional Occasions (14)
  | 'Soul-Touching'
  | 'Morning Prarthana'
  | 'Evening Aarti'
  | 'Deep Meditation'
  | 'Devotional Joy'
  | 'Brahma Muhurta'
  | 'Sharanagati (Surrender)'
  | 'Viraha Bhakti (Longing)'
  | 'Vatsalya (Childlike)'
  | 'Veera & Shakti'
  | 'Festive Sankirtan'
  | 'Shanti & Healing'
  | 'Ekanta Seva (Lullaby)'
  | 'Guru Vandana'
  // The 9 Navarasas (Core Musical Moods)
  | 'Shringara'
  | 'Hasya'
  | 'Karuna'
  | 'Raudra'
  | 'Veera'
  | 'Bhayanaka'
  | 'Bibhatsa'
  | 'Adbhuta'
  | 'Shanta'
  // The 5 Pancha Bhavas (Devotional Moods for Bhajan & Keertan)
  | 'Shanta Bhava'
  | 'Dasya Bhava'
  | 'Sakhya Bhava'
  | 'Vatsalya Bhava'
  | 'Madhurya Bhava'
  // The 8 Ashtanayika Bhavas (Shades of Love & Longing)
  | 'Vasakasajja'
  | 'Virahotkanthita'
  | 'Svadhinabhartruka'
  | 'Kalahantarita'
  | 'Khandita'
  | 'Vipralabdha'
  | 'Proshitabhartruka'
  | 'Abhisarika'
  // The 33 Vyabhichari Bhavas (Fleeting Vocal Emotions)
  | 'Nirveda'
  | 'Glani'
  | 'Shanka'
  | 'Asuya'
  | 'Mada'
  | 'Shrama'
  | 'Alasya'
  | 'Dainya'
  | 'Chinta'
  | 'Moha'
  | 'Smriti'
  | 'Dhriti'
  | 'Vreeda'
  | 'Chapalata'
  | 'Harsha'
  | 'Avega'
  | 'Jadata'
  | 'Garva'
  | 'Vishada'
  | 'Autsukya'
  | 'Nidra'
  | 'Apasmara'
  | 'Supta'
  | 'Vibodha'
  | 'Amarsha'
  | 'Avahittha'
  | 'Ugrata'
  | 'Mati'
  | 'Vyadhi'
  | 'Unmada'
  | 'Marana'
  | 'Trasa'
  | 'Vitarka';

export type MoodGroupId =
  | 'occasions'
  | 'navarasas'
  | 'pancha-bhavas'
  | 'ashtanayika-bhavas'
  | 'vyabhichari-bhavas';

export interface MoodGroupSpec {
  id: MoodGroupId;
  label: string;
  shortLabel: string;
  subtitle: string;
  moods: DevotionalMood[];
}

export type NavSection =
  | 'home'
  | 'library'
  | 'deities'
  | 'mukoti-devatalu'
  | 'bhagavad-gita'
  | 'itihasas-epics'
  | 'vedas-scriptures'
  | 'vratham-pooja'
  | 'dosha-nivarana'
  | 'teerthayatra'
  | 'collections'
  | 'rasi-phalalu'
  | 'kundali-matching'
  | 'vastu-shastra'
  | 'vedic-medicine'
  | 'yoga-mudras'
  | 'visualizer'
  | 'playlists'
  | 'ai-studio'
  | 'saved';

export type BackgroundMotifId =
  | 'all'
  | 'weapons'
  | 'tilaks'
  | 'vahanas'
  | 'custom'
  | 'none';

export type SacredIconCategory = 'weapons' | 'tilaks' | 'vahanas';
export type SacredBackgroundIntensity = 'subtle' | 'medium' | 'bold';

export interface SacredBgSelection {
  preset: BackgroundMotifId;
  selectedIconIds: string[];
  intensity: SacredBackgroundIntensity;
}

export type LogoShape = 'clean' | 'circle' | 'rounded';
export type LogoSize = 'sm' | 'md' | 'lg';

export type SoundPreset =
  | 'off'
  | 'om'
  | 'om-namah-shivaya'
  | 'maha-mrityunjaya'
  | 'om-namo-venkatesaya'
  | 'gayatri-mantra'
  | 'swamiye-sharanam-ayyappa'
  | 'sri-ram-jaya-ram'
  | 'sri-krishna-govind'
  | 'om-gam-ganapataye'
  | 'om-namo-narayanaya'
  | 'om-namo-vasudevaya'
  | 'sri-anjaneyam'
  | 'om-narasimhaya'
  | 'lakshmi-mantram'
  | 'durga-mantra'
  | 'om-saravana-bhava'
  | 'saraswati-mantra'
  | 'surya-mantra'
  | 'shani-mantra'
  | 'tanpura'
  | 'shruti-box'
  | 'bells'
  | 'shankha'
  | 'damaru'
  | 'bansuri'
  | 'venu'
  | 'shehnai'
  | 'nadaswaram'
  | 'harmonium'
  | 'sundari'
  | 'sitar'
  | 'veena'
  | 'rudra-veena'
  | 'chitraveena'
  | 'surbahar'
  | 'santoor'
  | 'swarmandal'
  | 'violin'
  | 'sarod'
  | 'esraj'
  | 'mandolin'
  | 'tabla'
  | 'mridangam'
  | 'pakhawaj'
  | 'dholak'
  | 'khol'
  | 'thavil'
  | 'ghatam'
  | 'kanjira'
  | 'morsing'
  | 'manjira';

export type InstrumentPreset = Exclude<SoundPreset, 'off'>;

export type SoundFamily = 'sacred' | 'mantra' | 'wind' | 'string' | 'percussion' | 'off';

export const MANTRA_CHANT_PRESETS: ReadonlySet<SoundPreset> = new Set<SoundPreset>([
  'om-namah-shivaya',
  'maha-mrityunjaya',
  'om-namo-venkatesaya',
  'gayatri-mantra',
  'swamiye-sharanam-ayyappa',
  'sri-ram-jaya-ram',
  'sri-krishna-govind',
  'om-gam-ganapataye',
  'om-namo-narayanaya',
  'om-namo-vasudevaya',
  'sri-anjaneyam',
  'om-narasimhaya',
  'lakshmi-mantram',
  'durga-mantra',
  'om-saravana-bhava',
  'saraswati-mantra',
  'surya-mantra',
  'shani-mantra',
]);

export interface SoundOption {
  id: SoundPreset;
  label: string;
  subtitle: string;
  family: SoundFamily;
}

export interface ExternalAudioAsset {
  id: InstrumentPreset;
  url: string;
  title: string;
  attribution: string;
  baseBpm: number;
  crossfadeSec: number;
  isCustom: boolean;
  sourceType: 'manifest' | 'url' | 'file';
}

export const SOUND_OPTIONS: SoundOption[] = [
  {
    id: 'om',
    label: 'Om (Aum)',
    subtitle: 'Deep Vedic vocal 136.1 Hz cosmic resonance',
    family: 'sacred',
  },
  {
    id: 'om-namah-shivaya',
    label: 'Om Namah Shivaya',
    subtitle: 'Authentic Panchakshara Mahamantra temple musical chanting to Lord Shiva',
    family: 'mantra',
  },
  {
    id: 'maha-mrityunjaya',
    label: 'Maha Mrityunjaya Mantra',
    subtitle: 'Original Vedic Tryambakam healing & protection chant to Lord Shiva',
    family: 'mantra',
  },
  {
    id: 'om-namo-venkatesaya',
    label: 'Om Namo Venkatesaya',
    subtitle: 'Tirumala Srinivasa Balaji sacred mantra chanting',
    family: 'mantra',
  },
  {
    id: 'gayatri-mantra',
    label: 'Gayatri Mantra',
    subtitle: 'Vedic Savitur Gayatri Mahamantra chanting',
    family: 'mantra',
  },
  {
    id: 'swamiye-sharanam-ayyappa',
    label: 'Swamiye Sharanam Ayyappa',
    subtitle: 'Sabarimala Sharanu Gosha sacred devotional chant',
    family: 'mantra',
  },
  {
    id: 'sri-ram-jaya-ram',
    label: 'Sri Ram Jaya Ram Jaya Jaya Ram',
    subtitle: 'Timeless Taraka Nama Japa chanting to Lord Rama',
    family: 'mantra',
  },
  {
    id: 'sri-krishna-govind',
    label: 'Sri Krishna Govind Hare Murari',
    subtitle: 'Soulful Vrindavan Krishna nama sankirtan chanting',
    family: 'mantra',
  },
  {
    id: 'om-gam-ganapataye',
    label: 'Om Gam Ganapataye Namaha',
    subtitle: 'Auspicious Ganesha Moola Mantra Vedic chanting',
    family: 'mantra',
  },
  {
    id: 'om-namo-narayanaya',
    label: 'Om Namo Narayanaya',
    subtitle: 'Sacred Ashtakshara Mahamantra chanting to Lord Vishnu',
    family: 'mantra',
  },
  {
    id: 'om-namo-vasudevaya',
    label: 'Om Namo Vasudevaya',
    subtitle: 'Sacred Dwadashakshara Bhagavate Vasudevaya chant',
    family: 'mantra',
  },
  {
    id: 'sri-anjaneyam',
    label: 'Sri Anjaneyam',
    subtitle: 'Protective Hanuman Dhyana & Anjaneya mantra chanting',
    family: 'mantra',
  },
  {
    id: 'om-narasimhaya',
    label: 'Om Narasimhaya Namaha',
    subtitle: 'Fearless protective chant to Lord Lakshmi Narasimha Swamy',
    family: 'mantra',
  },
  {
    id: 'lakshmi-mantram',
    label: 'Lakshmi Mantram',
    subtitle: 'Authentic Sri Mahalakshmi Ashtakam devotional chanting',
    family: 'mantra',
  },
  {
    id: 'durga-mantra',
    label: 'Durga Mantra (Mahishasura Mardini)',
    subtitle: 'Original devotional Maa Durga & Devi Stotram musical chanting',
    family: 'mantra',
  },
  {
    id: 'om-saravana-bhava',
    label: 'Subrahmanya Bhujangam (Murugan)',
    subtitle: 'Traditional Adi Shankara chanting to Lord Murugan / Kartikeya',
    family: 'mantra',
  },
  {
    id: 'saraswati-mantra',
    label: 'Saraswati Vandana',
    subtitle: 'Authentic musical Saraswati Vandana prayer for wisdom & arts',
    family: 'mantra',
  },
  {
    id: 'surya-mantra',
    label: 'Aditya Hrudayam (Surya)',
    subtitle: 'Traditional classical Aditya Hrudayam solar chanting to Lord Surya',
    family: 'mantra',
  },
  {
    id: 'shani-mantra',
    label: 'Shani Maha Mantra (Neelanjana)',
    subtitle: 'Authentic Neelanjana Samabhasam Navagraha chanting to Lord Shani',
    family: 'mantra',
  },
  {
    id: 'tanpura',
    label: 'Tanpura',
    subtitle: '4-string Pa–Sa–Sa–Sa jawari concert shruti drone',
    family: 'sacred',
  },
  {
    id: 'shruti-box',
    label: 'Shruti Box (Surpeti)',
    subtitle: 'Warm continuous Sa–Pa bellows drone for chanting & bhajans',
    family: 'sacred',
  },
  {
    id: 'bells',
    label: 'Temple Bells',
    subtitle: 'Resonant brass ghanta & sandhya aarti chimes',
    family: 'sacred',
  },
  {
    id: 'shankha',
    label: 'Sacred Shankha',
    subtitle: 'Auspicious Vedic Dakshinavarti conch shell call',
    family: 'sacred',
  },
  {
    id: 'damaru',
    label: 'Shiva Damaru',
    subtitle: 'Sacred rhythmic pellet drum invoking Mahadeva Nataraja',
    family: 'sacred',
  },
  {
    id: 'bansuri',
    label: 'Bansuri Flute',
    subtitle: 'Vrindavan bamboo flute in Raga Yaman',
    family: 'wind',
  },
  {
    id: 'venu',
    label: 'Carnatic Venu Flute',
    subtitle: 'Bright South Indian 8-hole bamboo flute for Carnatic kritis',
    family: 'wind',
  },
  {
    id: 'shehnai',
    label: 'Shehnai',
    subtitle: 'Auspicious Kashi temple reed in Raga Bhairav',
    family: 'wind',
  },
  {
    id: 'nadaswaram',
    label: 'Nadaswaram',
    subtitle: 'South Indian temple double-reed alapana',
    family: 'wind',
  },
  {
    id: 'harmonium',
    label: 'Harmonium',
    subtitle: 'Warm Indian reed organ bhajan accompaniment',
    family: 'wind',
  },
  {
    id: 'sundari',
    label: 'Sundari Temple Reed',
    subtitle: 'Sweet compact Maharashtra temple double-reed melody',
    family: 'wind',
  },
  {
    id: 'sitar',
    label: 'Sitar',
    subtitle: 'Classical plucked sitar with shimmering sympathetic strings',
    family: 'string',
  },
  {
    id: 'veena',
    label: 'Saraswati Veena',
    subtitle: 'Deep Carnatic gamaka resonance in Raga Kiravani',
    family: 'string',
  },
  {
    id: 'rudra-veena',
    label: 'Rudra Veena (Been)',
    subtitle: 'Deep meditative ancient Dhrupad & Shiva stick-zither',
    family: 'string',
  },
  {
    id: 'chitraveena',
    label: 'Chitraveena (Gottuvadyam)',
    subtitle: 'Fretless 21-string South Indian slide veena with vocal glide',
    family: 'string',
  },
  {
    id: 'surbahar',
    label: 'Surbahar (Bass Sitar)',
    subtitle: 'Deep contemplative bass sitar for slow meditative alap',
    family: 'string',
  },
  {
    id: 'santoor',
    label: 'Santoor',
    subtitle: 'Kashmiri 100-string hammered dulcimer arpeggios',
    family: 'string',
  },
  {
    id: 'swarmandal',
    label: 'Swarmandal',
    subtitle: 'Shimmering Indian devotional harp accompanying classical vocals',
    family: 'string',
  },
  {
    id: 'violin',
    label: 'Carnatic Violin',
    subtitle: 'Soulful bowed raga melody with gamaka slides',
    family: 'string',
  },
  {
    id: 'sarod',
    label: 'Sarod',
    subtitle: 'Deep fretless metal-fingerboard plucked melody',
    family: 'string',
  },
  {
    id: 'esraj',
    label: 'Esraj / Sarangi',
    subtitle: 'Lyrical bowed classical devotional string resonance',
    family: 'string',
  },
  {
    id: 'mandolin',
    label: 'Carnatic Mandolin',
    subtitle: 'Crystalline devotional South Indian plucked classical mandolin',
    family: 'string',
  },
  {
    id: 'tabla',
    label: 'Tabla (Keherwa)',
    subtitle: 'Authentic 8-beat bhajan theka (Dha Ge Na Ti Na Ka Dhin Na)',
    family: 'percussion',
  },
  {
    id: 'mridangam',
    label: 'Mridangam (Adi)',
    subtitle: 'Carnatic temple percussion in 8-beat Adi Tala',
    family: 'percussion',
  },
  {
    id: 'pakhawaj',
    label: 'Pakhawaj (Chautal)',
    subtitle: 'Ancient Dhrupad & Haveli Sangeet double-headed barrel drum',
    family: 'percussion',
  },
  {
    id: 'dholak',
    label: 'Bhajan Dholak',
    subtitle: 'Warm North Indian folk & temple aarti double-headed drum',
    family: 'percussion',
  },
  {
    id: 'khol',
    label: 'Sri Khol (Mridanga)',
    subtitle: 'Gaudiya Vaishnava terracotta drum for joyful sankirtan',
    family: 'percussion',
  },
  {
    id: 'thavil',
    label: 'Temple Thavil',
    subtitle: 'Resonant South Indian barrel drum paired with Nadaswaram',
    family: 'percussion',
  },
  {
    id: 'ghatam',
    label: 'Ghatam',
    subtitle: 'Resonant Carnatic earthen clay-pot rhythmic percussion',
    family: 'percussion',
  },
  {
    id: 'kanjira',
    label: 'Kanjira',
    subtitle: 'Crisp Carnatic handheld frame drum with brass jingles',
    family: 'percussion',
  },
  {
    id: 'morsing',
    label: 'Morsing (Jaw Harp)',
    subtitle: 'Rhythmic South Indian metallic percussive accompaniment',
    family: 'percussion',
  },
  {
    id: 'manjira',
    label: 'Manjira / Kartal',
    subtitle: 'Shimmering temple brass hand cymbals for kirtan & aarti',
    family: 'percussion',
  },
  {
    id: 'off',
    label: 'Silent',
    subtitle: 'Mute devotional studio sound',
    family: 'off',
  },
];

const VALID_SOUND_PRESETS = new Set<SoundPreset>(SOUND_OPTIONS.map((o) => o.id));

export function normalizeSoundPreset(raw: unknown): SoundPreset {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().toLowerCase().replace(/[\s_]+/g, '-');
    if (VALID_SOUND_PRESETS.has(cleaned as SoundPreset)) {
      return cleaned as SoundPreset;
    }
    if (cleaned === 'flute') return 'bansuri';
    if (cleaned === 'carnatic-flute') return 'venu';
    if (cleaned === 'conch') return 'shankha';
    if (cleaned === 'cymbals' || cleaned === 'kartal') return 'manjira';
    if (cleaned === 'dilruba' || cleaned === 'sarangi') return 'esraj';
    if (cleaned === 'gottuvadyam') return 'chitraveena';
    if (cleaned === 'been' || cleaned === 'rudraveena') return 'rudra-veena';
    if (cleaned === 'surpeti' || cleaned === 'shrutibox') return 'shruti-box';
    if (cleaned === 'sri-khol' || cleaned === 'mridanga') return 'khol';
    if (cleaned === 'shiva' || cleaned === 'namah-shivaya' || cleaned === 'shiva-mantra' || cleaned === 'panchakshara') return 'om-namah-shivaya';
    if (cleaned === 'mrityunjaya' || cleaned === 'mahamrityunjaya' || cleaned === 'tryambakam') return 'maha-mrityunjaya';
    if (cleaned === 'venkatesaya' || cleaned === 'balaji') return 'om-namo-venkatesaya';
    if (cleaned === 'gayatri') return 'gayatri-mantra';
    if (cleaned === 'ayyappa' || cleaned === 'sharanam-ayyappa') return 'swamiye-sharanam-ayyappa';
    if (cleaned === 'ram-mantra' || cleaned === 'sri-ram') return 'sri-ram-jaya-ram';
    if (cleaned === 'krishna-govind' || cleaned === 'hare-murari') return 'sri-krishna-govind';
    if (cleaned === 'ganapati' || cleaned === 'ganesh-mantra') return 'om-gam-ganapataye';
    if (cleaned === 'narayanaya' || cleaned === 'narayana') return 'om-namo-narayanaya';
    if (cleaned === 'vasudevaya' || cleaned === 'om-namo-bhagavate-vasudevaya') return 'om-namo-vasudevaya';
    if (cleaned === 'anjaneyam' || cleaned === 'hanuman-mantra') return 'sri-anjaneyam';
    if (cleaned === 'narasimha' || cleaned === 'om-narasimhaya-namaha') return 'om-narasimhaya';
    if (cleaned === 'lakshmi' || cleaned === 'mahalakshmi-mantra') return 'lakshmi-mantram';
    if (cleaned === 'durga' || cleaned === 'devi' || cleaned === 'aigiri-nandini' || cleaned === 'mahishasura-mardini') return 'durga-mantra';
    if (cleaned === 'murugan' || cleaned === 'subramanya' || cleaned === 'subrahmanya' || cleaned === 'saravana-bhava') return 'om-saravana-bhava';
    if (cleaned === 'saraswati' || cleaned === 'saraswati-vandana') return 'saraswati-mantra';
    if (cleaned === 'surya' || cleaned === 'aditya' || cleaned === 'aditya-hrudayam') return 'surya-mantra';
    if (cleaned === 'shani' || cleaned === 'shani-dev' || cleaned === 'neelanjana') return 'shani-mantra';
  }
  return 'om';
}

export type RasaCategory =
  | 'shanta'
  | 'bhakti'
  | 'karuna'
  | 'veera'
  | 'utsaha'
  | 'gambhira';

export interface RasaPaletteTokens {
  accent: string;
  accentSoft: string;
  secondary: string;
  gold: string;
  glow: string;
}

export interface RasaVisualProfile {
  id: RasaCategory;
  label: string;
  /** Multiplier applied to animation phase velocity (< 1 = slower/meditative, > 1 = energetic) */
  speedMultiplier: number;
  /** Multiplier applied to audio-reactive expansion amplitude */
  amplitudeMultiplier: number;
  /** Exponential smoothing factor for audio energy (lower = silkier, higher = snappier) */
  energySmoothing: number;
  /** Soft background opacity scaling for light & dark mode */
  backdropOpacityLight: number;
  backdropOpacityDark: number;
  light: RasaPaletteTokens;
  dark: RasaPaletteTokens;
}

export interface RagaInfo {
  name: string;
  rasa: string;
  rasaDescription: string;
  timeOfDay: string;
  prahar?: string;
  swaraLabel?: string;
  arohanaSemitones?: number[];
  avarohanaSemitones?: number[];
}

export interface ClassicalMusicMeta {
  ragam: string;
  alternateRagams: string[];
  talam: string;
  bpm: number;
  tempoLabel: string;
  shruti: string;
  recommendedInstrument: SoundPreset;
  hashtags: string[];
  ragaInfo?: RagaInfo;
}

export interface Bhajan {
  id: string;
  title: string;
  subtitle: string;
  deity: Deity;
  category: BhajanCategory;
  mood: DevotionalMood;
  language: string;
  poet: string;
  openingVerse: string;
  lyricsOriginal: string;
  lyricsTransliteration: string;
  meaning: string;
  readTimeMinutes: number;
  featured: boolean;
  isPublic: boolean;
  authorUid: string;
  authorName: string;
  createdAtMs: number;
  updatedAtMs: number;
  source: 'curated' | 'community';
}

export interface BhajanFormInput {
  title: string;
  subtitle: string;
  deity: Deity;
  category: BhajanCategory;
  language: string;
  mood: DevotionalMood;
  poet: string;
  openingVerse: string;
  lyricsOriginal: string;
  lyricsTransliteration: string;
  meaning: string;
  readTimeMinutes: number;
  featured: boolean;
}

export interface Reflection {
  id: string;
  bhajanId?: string;
  bhajanSlug?: string;
  authorUid: string;
  authorName: string;
  message: string;
  isPublic?: boolean;
  createdAtMs: number;
}

export interface HomeComment {
  id: string;
  authorUid: string;
  authorName: string;
  message: string;
  isPublic?: boolean;
  createdAtMs: number;
}

export interface PublicStats {
  followerCount: number;
  likeCount: number;
  ratingSum: number;
  ratingCount: number;
}

export interface UserRating {
  stars: number;
  comment: string;
  createdAtMs?: number;
  updatedAtMs?: number;
}

export interface TranslatedPageItem {
  id: string;
  title: string;
  subtitle: string;
  openingVerse: string;
}

export interface SiteBranding {
  logoUrl: string;
  brandHandle: string;
  tagline: string;
  logoShape: LogoShape;
  logoSize: LogoSize;
  defaultSound: SoundPreset;
}

export type FontStyleId =
  | 'default'
  | 'notoserif'
  | 'cormorant'
  | 'lora'
  | 'jakarta'
  | 'devanagari'
  | 'mono'
  | 'cinzel'
  | 'playfair'
  | 'ebgaramond'
  | 'fraunces'
  | 'kalam'
  | 'tiro';

export interface TypographyPrefs {
  fontStyle: FontStyleId;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  fontColor: string; // 'default' or hex color
  fontScale: number; // 85 to 135 (%)
}

export const DEFAULT_TYPOGRAPHY_PREFS: TypographyPrefs = {
  fontStyle: 'default',
  bold: false,
  italic: false,
  underline: false,
  fontColor: 'default',
  fontScale: 100,
};

export const DEFAULT_LOGO_URL = '/assets/brand-logo-transparent.png';
export const FALLBACK_BRAND_LOGO_URL =
  '/assets/aistudio/2cad47e9-3982-4b2f-8212-5ddbf631dcec_e377d023.png';

export const DEFAULT_SITE_BRANDING: SiteBranding = {
  logoUrl: DEFAULT_LOGO_URL,
  brandHandle: '@OnlyDevotional9',
  tagline: 'Sanātana Dharma · Sacred Bhajans & Soul-Touching Lyrics',
  logoShape: 'circle',
  logoSize: 'md',
  defaultSound: 'om',
};

export type SiteVisibility = 'public' | 'private';

export interface SitePublishState {
  visibility: SiteVisibility;
  announcement: string;
  maintenanceNote: string;
  releaseVersion: string;
  refreshNonce: number;
  updatedAtMs: number;
  publishedAtMs: number;
}

export const DEFAULT_SITE_PUBLISH_STATE: SitePublishState = {
  visibility: 'public',
  announcement: '',
  maintenanceNote:
    'OnlyDevotional9 is currently being refreshed with new sacred updates. Please check back in a few moments.',
  releaseVersion: 'v1.0',
  refreshNonce: 0,
  updatedAtMs: 0,
  publishedAtMs: 0,
};

export const BLUEPRINT_LIMITS = {
  title: { min: 2, max: 140 },
  subtitle: { min: 0, max: 220 },
  language: { min: 2, max: 40 },
  poet: { min: 2, max: 80 },
  openingVerse: { min: 5, max: 320 },
  lyricsOriginal: { min: 0, max: 15000 },
  lyricsTransliteration: { min: 10, max: 15000 },
  meaning: { min: 0, max: 6000 },
  readTimeMinutes: { min: 1, max: 60 },
  reflectionMessage: { min: 2, max: 600 },
  ratingComment: { min: 0, max: 400 },
  playlistName: { min: 1, max: 80 },
  playlistDescription: { min: 0, max: 240 },
  playlistMaxItems: 100,
  brandHandle: { min: 1, max: 60 },
  tagline: { min: 0, max: 200 },
  siteAnnouncement: { min: 0, max: 280 },
  siteMaintenanceNote: { min: 0, max: 300 },
  siteReleaseVersion: { min: 1, max: 40 },
} as const;

export type PlaylistTheme =
  | 'morning-chants'
  | 'evening-aarti'
  | 'meditation-music'
  | 'festival-special'
  | 'deity-devotion'
  | 'custom';

export interface BhajanPlaylist {
  id: string;
  name: string;
  description: string;
  theme: PlaylistTheme;
  preferredSound: SoundPreset;
  bhajanIds: string[];
  ownerUid: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface PlaylistThemeSpec {
  id: PlaylistTheme;
  label: string;
  sanskrit: string;
  defaultDescription: string;
  defaultSound: SoundPreset;
  matchingMoods: DevotionalMood[];
}

export const PLAYLIST_THEME_SPECS: PlaylistThemeSpec[] = [
  {
    id: 'morning-chants',
    label: 'Morning Chants',
    sanskrit: 'सुप्रभात स्तोत्र',
    defaultDescription:
      'Dawn Suprabhatam, uplifting stotras, and serene prayers to begin the morning in stillness.',
    defaultSound: 'bansuri',
    matchingMoods: ['Morning Prarthana', 'Brahma Muhurta'],
  },
  {
    id: 'evening-aarti',
    label: 'Evening Aarti',
    sanskrit: 'सन्ध्या आरती',
    defaultDescription:
      'Twilight lamp offerings, celebratory aartis, and temple bell chants for sandhya puja.',
    defaultSound: 'bells',
    matchingMoods: ['Evening Aarti', 'Devotional Joy', 'Ekanta Seva (Lullaby)'],
  },
  {
    id: 'meditation-music',
    label: 'Meditation Music',
    sanskrit: 'ध्यान साधना',
    defaultDescription:
      'Contemplative mantras, deep Om resonance, and soul-touching verses for quiet dhyana.',
    defaultSound: 'om',
    matchingMoods: ['Deep Meditation', 'Soul-Touching', 'Shanti & Healing', 'Sharanagati (Surrender)'],
  },
  {
    id: 'festival-special',
    label: 'Festival Special',
    sanskrit: 'उत्सव सङ्ग्रह',
    defaultDescription:
      'Auspicious hymns for Ekadashi, Navaratri, Shivaratri, Janmashtami, and sacred festivals.',
    defaultSound: 'shehnai',
    matchingMoods: ['Devotional Joy', 'Festive Sankirtan', 'Veera & Shakti'],
  },
  {
    id: 'deity-devotion',
    label: 'Deity Devotion',
    sanskrit: 'इष्टदेव भक्ति',
    defaultDescription:
      'Dedicated hymns, ashtakams, and nama japa focused on your chosen Ishta Devata.',
    defaultSound: 'tanpura',
    matchingMoods: ['Soul-Touching', 'Viraha Bhakti (Longing)', 'Vatsalya (Childlike)', 'Guru Vandana'],
  },
  {
    id: 'custom',
    label: 'Custom Collection',
    sanskrit: 'भक्ति सङ्ग्रह',
    defaultDescription:
      'Your personal sequence of devotional songs, mantras, and contemplative lyrics.',
    defaultSound: 'tanpura',
    matchingMoods: [],
  },
];

export const STARTER_PLAYLIST_TEMPLATES: Array<{
  id: string;
  name: string;
  description: string;
  theme: PlaylistTheme;
  preferredSound: SoundPreset;
}> = [
  {
    id: 'morning-chants',
    name: 'Morning Chants',
    description:
      'Dawn prayers, Suprabhatam, and uplifting hymns to begin the day with serenity.',
    theme: 'morning-chants',
    preferredSound: 'bansuri',
  },
  {
    id: 'evening-aarti',
    name: 'Evening Aarti',
    description:
      'Twilight lamp offerings, celebratory aartis, and temple bell chants for sandhya worship.',
    theme: 'evening-aarti',
    preferredSound: 'bells',
  },
  {
    id: 'meditation-music',
    name: 'Meditation Music',
    description:
      'Contemplative mantras, deep Om vibration, and soul-touching verses for quiet dhyana.',
    theme: 'meditation-music',
    preferredSound: 'om',
  },
];

export const DEITIES: Deity[] = [
  'Shiva',
  'Krishna',
  'Rama',
  'Devi',
  'Hanuman',
  'Ganesha',
  'Vishnu',
  'Lakshmi',
  'Saraswati',
  'Murugan',
  'Ayyappa',
  'Surya',
  'Narasimha',
  'Venkateswara',
  'Dattatreya',
  'Kali',
  'Gayatri',
  'Annapurna',
  'Navagraha',
  'Brahma',
  'Parvati',
  'Radha',
  'Sita',
  'Shani',
  'Dhanvantari',
  'Hayagriva',
  'Varaha',
  'Vamana',
  'Parashurama',
  'Jagannath',
  'Vitthala',
  'Bhairava',
  'Lalita',
  'Meenakshi',
  'Ganga',
  'Universal',
];

export const CATEGORIES: BhajanCategory[] = [
  'Bhajan',
  'Soul Lyrics',
  'Aarti',
  'Stotra',
  'Mantra',
];

export const MOOD_GROUPS: MoodGroupSpec[] = [
  {
    id: 'occasions',
    label: 'Devotional Occasions & Bhakti Traditions (14)',
    shortLabel: 'Devotional Occasions',
    subtitle: 'Traditional temple hours, sacred vows, and daily prayer occasions.',
    moods: [
      'Soul-Touching',
      'Morning Prarthana',
      'Evening Aarti',
      'Deep Meditation',
      'Devotional Joy',
      'Brahma Muhurta',
      'Sharanagati (Surrender)',
      'Viraha Bhakti (Longing)',
      'Vatsalya (Childlike)',
      'Veera & Shakti',
      'Festive Sankirtan',
      'Shanti & Healing',
      'Ekanta Seva (Lullaby)',
      'Guru Vandana',
    ],
  },
  {
    id: 'navarasas',
    label: 'The 9 Navarasas — Core Musical Moods (9)',
    shortLabel: '9 Navarasas',
    subtitle: 'The nine foundational rasas of Natya Shastra and Indian classical music.',
    moods: [
      'Shringara',
      'Hasya',
      'Karuna',
      'Raudra',
      'Veera',
      'Bhayanaka',
      'Bibhatsa',
      'Adbhuta',
      'Shanta',
    ],
  },
  {
    id: 'pancha-bhavas',
    label: 'The 5 Pancha Bhavas — Bhajan & Keertan Moods (5)',
    shortLabel: '5 Pancha Bhavas',
    subtitle: 'The five classical attitudes of personal devotion in Bhakti literature.',
    moods: [
      'Shanta Bhava',
      'Dasya Bhava',
      'Sakhya Bhava',
      'Vatsalya Bhava',
      'Madhurya Bhava',
    ],
  },
  {
    id: 'ashtanayika-bhavas',
    label: 'The 8 Ashtanayika Bhavas — Shades of Love & Longing (8)',
    shortLabel: '8 Ashtanayika Bhavas',
    subtitle: 'The eight nuanced emotional states of devotion, separation, and reunion.',
    moods: [
      'Vasakasajja',
      'Virahotkanthita',
      'Svadhinabhartruka',
      'Kalahantarita',
      'Khandita',
      'Vipralabdha',
      'Proshitabhartruka',
      'Abhisarika',
    ],
  },
  {
    id: 'vyabhichari-bhavas',
    label: 'The 33 Vyabhichari Bhavas — Fleeting Vocal Emotions (33)',
    shortLabel: '33 Vyabhichari Bhavas',
    subtitle: 'The thirty-three transitory emotional shadings that color classical vocal phrasing.',
    moods: [
      'Nirveda',
      'Glani',
      'Shanka',
      'Asuya',
      'Mada',
      'Shrama',
      'Alasya',
      'Dainya',
      'Chinta',
      'Moha',
      'Smriti',
      'Dhriti',
      'Vreeda',
      'Chapalata',
      'Harsha',
      'Avega',
      'Jadata',
      'Garva',
      'Vishada',
      'Autsukya',
      'Nidra',
      'Apasmara',
      'Supta',
      'Vibodha',
      'Amarsha',
      'Avahittha',
      'Ugrata',
      'Mati',
      'Vyadhi',
      'Unmada',
      'Marana',
      'Trasa',
      'Vitarka',
    ],
  },
];

export const MOODS: DevotionalMood[] = MOOD_GROUPS.flatMap((group) => group.moods);
