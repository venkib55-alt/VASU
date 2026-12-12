import type { BhajanCategory, Deity, DevotionalMood } from '../types';

export type LanguageCode =
  // Classical & Indian Languages (14)
  | 'en'
  | 'hi'
  | 'te'
  | 'ta'
  | 'kn'
  | 'ml'
  | 'mr'
  | 'gu'
  | 'bn'
  | 'pa'
  | 'or'
  | 'as'
  | 'sa'
  | 'ur'
  // South & Southeast Asia (7)
  | 'ne'
  | 'si'
  | 'id'
  | 'ms'
  | 'th'
  | 'vi'
  | 'tl'
  // East Asia (4)
  | 'zh'
  | 'zh-TW'
  | 'ja'
  | 'ko'
  // Europe & Americas (12)
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'it'
  | 'ru'
  | 'nl'
  | 'pl'
  | 'uk'
  | 'el'
  | 'sv'
  | 'tr'
  // Middle East & Africa (5)
  | 'ar'
  | 'fa'
  | 'he'
  | 'sw'
  | 'am';

export type LanguageRegionGroup =
  | 'Classical & Global'
  | 'South Indian'
  | 'North, West & East Indian'
  | 'South & Southeast Asia'
  | 'East Asia'
  | 'Europe & Americas'
  | 'Middle East & Africa';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  region: LanguageRegionGroup;
  rtl?: boolean;
}

export const INDIAN_LANGUAGES: LanguageOption[] = [
  // Classical & Global
  { code: 'en', name: 'English', nativeName: 'English', region: 'Classical & Global' },
  { code: 'sa', name: 'Sanskrit', nativeName: 'संस्कृतम्', region: 'Classical & Global' },
  // South Indian
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', region: 'South Indian' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', region: 'South Indian' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', region: 'South Indian' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', region: 'South Indian' },
  // North, West & East Indian
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', region: 'North, West & East Indian' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', region: 'North, West & East Indian' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', region: 'North, West & East Indian' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', region: 'North, West & East Indian' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', region: 'North, West & East Indian' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', region: 'North, West & East Indian' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', region: 'North, West & East Indian' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', region: 'North, West & East Indian', rtl: true },
  // South & Southeast Asia
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', region: 'South & Southeast Asia' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල', region: 'South & Southeast Asia' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', region: 'South & Southeast Asia' },
  { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', region: 'South & Southeast Asia' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', region: 'South & Southeast Asia' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', region: 'South & Southeast Asia' },
  { code: 'tl', name: 'Filipino', nativeName: 'Filipino', region: 'South & Southeast Asia' },
  // East Asia
  { code: 'zh', name: 'Chinese (Simplified)', nativeName: '简体中文', region: 'East Asia' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', nativeName: '繁體中文', region: 'East Asia' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', region: 'East Asia' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', region: 'East Asia' },
  // Europe & Americas
  { code: 'es', name: 'Spanish', nativeName: 'Español', region: 'Europe & Americas' },
  { code: 'fr', name: 'French', nativeName: 'Français', region: 'Europe & Americas' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', region: 'Europe & Americas' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', region: 'Europe & Americas' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', region: 'Europe & Americas' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', region: 'Europe & Americas' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', region: 'Europe & Americas' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', region: 'Europe & Americas' },
  { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', region: 'Europe & Americas' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', region: 'Europe & Americas' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', region: 'Europe & Americas' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', region: 'Europe & Americas' },
  // Middle East & Africa
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', region: 'Middle East & Africa', rtl: true },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', region: 'Middle East & Africa', rtl: true },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', region: 'Middle East & Africa', rtl: true },
  { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili', region: 'Middle East & Africa' },
  { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', region: 'Middle East & Africa' },
];

export const WORLD_LANGUAGES: LanguageOption[] = INDIAN_LANGUAGES;

export interface UITranslations {
  navLibrary: string;
  navDeities: string;
  navCollections: string;
  navSaved: string;
  publishBhajan: string;
  heroKicker: string;
  heroHeadline: string;
  heroDescription: string;
  exploreLibrary: string;
  readFeatured: string;
  dailyContemplation: string;
  emblemSubtitle: string;
  publicHymns: string;
  followersLabel: string;
  followerSingular: string;
  freeAccess: string;
  scriptAndTranslit: string;
  follow: string;
  following: string;
  bellAll: string;
  bellMuted: string;
  followSocialHint: string;
  searchPlaceholder: string;
  allDeities: string;
  allForms: string;
  clearFilters: string;
  paperLight: string;
  eveningDark: string;
  translateWebsite: string;
  featuredLabel: string;
  readFullLyrics: string;
  read: string;
  save: string;
  savedLabel: string;
  minChant: string;
  noMatchesTitle: string;
  noMatchesDesc: string;
  resetFilters: string;
  backToLibrary: string;
  copyLyrics: string;
  copied: string;
  shareLink: string;
  linkCopied: string;
  sideBySide: string;
  originalScript: string;
  transliteration: string;
  meaning: string;
  autoScroll: string;
  pauseScroll: string;
  hymnDetails: string;
  reflections: string;
  postReflection: string;
  signInToReflect: string;
  continueReading: string;
  translatingNotice: string;
  translatedNotice: string;
  retryTranslation: string;
  browseByDeity: string;
  devotionalCollections: string;
  savedBhajans: string;
  shareWebsite: string;
  websiteLinkCopied: string;
  deities: Record<Deity, string>;
  categories: Record<BhajanCategory, string>;
  moods: Record<DevotionalMood, string>;
}

const EN: UITranslations = {
  navLibrary: 'Library',
  navDeities: 'Deities',
  navCollections: 'Collections',
  navSaved: 'Saved',
  publishBhajan: 'Publish Bhajan',
  heroKicker: 'Sanātana Dharma · Public Devotional Sanctuary',
  heroHeadline: 'Sacred Bhajans & Soul-Touching Lyrics',
  heroDescription:
    'An open, peaceful home for timeless Sanātana Dharma bhajans, stotras, evening aartis, and heart-touching devotional songs—readable in 42 Indian and worldwide languages.',
  exploreLibrary: 'Explore Bhajan Library',
  readFeatured: 'Read Featured',
  dailyContemplation: 'Daily Contemplation',
  emblemSubtitle:
    'Follow @OnlyDevotional9 for new soul-touching bhajans, stotras, and sacred song lyrics.',
  publicHymns: 'Public Hymns',
  followersLabel: 'Followers',
  followerSingular: 'Follower',
  freeAccess: 'Free Public Access',
  scriptAndTranslit: '42 Indian & Worldwide Languages',
  follow: 'Follow',
  following: 'Following',
  bellAll: 'Alerts On',
  bellMuted: 'Alerts Off',
  followSocialHint: 'Connect on Instagram & YouTube',
  searchPlaceholder: 'Search bhajans, lyrics, deities, or poets...',
  allDeities: 'All Deities',
  allForms: 'All',
  clearFilters: 'Clear Filters',
  paperLight: 'Paper Light',
  eveningDark: 'Evening Dark',
  translateWebsite: 'Translate',
  featuredLabel: 'Featured Devotional',
  readFullLyrics: 'Read Full Lyrics',
  read: 'Read',
  save: 'Save',
  savedLabel: 'Saved',
  minChant: 'min chant',
  noMatchesTitle: 'No matching bhajans found',
  noMatchesDesc:
    'Try clearing your filters, or publish this devotional song to share it with the public archive.',
  resetFilters: 'Reset Filters',
  backToLibrary: 'Back to Library',
  copyLyrics: 'Copy Lyrics',
  copied: 'Copied',
  shareLink: 'Share Link',
  linkCopied: 'Link Copied',
  sideBySide: 'Side-by-Side',
  originalScript: 'Original Script',
  transliteration: 'Transliteration',
  meaning: 'Meaning',
  autoScroll: 'Auto-Scroll',
  pauseScroll: 'Pause Scroll',
  hymnDetails: 'Hymn Details',
  reflections: 'Devotee Reflections',
  postReflection: 'Post Reflection',
  signInToReflect: 'Sign In to Reflect',
  continueReading: 'Continue Reading',
  translatingNotice: 'Translating lyrics & meaning',
  translatedNotice: 'Translated reading edition',
  retryTranslation: 'Retry Translation',
  browseByDeity: 'Browse by Deity',
  devotionalCollections: 'Devotional Collections',
  savedBhajans: 'Saved Bhajans',
  shareWebsite: 'Share Public Website',
  websiteLinkCopied: 'Website Link Copied',
  deities: {
    Shiva: 'Shiva',
    Krishna: 'Krishna',
    Rama: 'Rama',
    Devi: 'Devi',
    Hanuman: 'Hanuman',
    Ganesha: 'Ganesha',
    Vishnu: 'Vishnu',
    Lakshmi: 'Lakshmi',
    Saraswati: 'Saraswati',
    Murugan: 'Murugan',
    Ayyappa: 'Ayyappa',
    Surya: 'Surya',
    Narasimha: 'Narasimha',
    Venkateswara: 'Venkateswara',
    Dattatreya: 'Dattatreya',
    Kali: 'Maa Kali',
    Gayatri: 'Maa Gayatri',
    Annapurna: 'Maa Annapurna',
    Navagraha: 'Navagraha',
    Brahma: 'Brahma',
    Parvati: 'Maa Parvati',
    Radha: 'Radha Rani',
    Sita: 'Maa Sita',
    Shani: 'Shani Dev',
    Dhanvantari: 'Dhanvantari',
    Hayagriva: 'Hayagriva',
    Varaha: 'Varaha',
    Vamana: 'Vamana',
    Parashurama: 'Parashurama',
    Jagannath: 'Jagannath',
    Vitthala: 'Vitthala',
    Bhairava: 'Kala Bhairava',
    Lalita: 'Maa Lalita',
    Meenakshi: 'Maa Meenakshi',
    Ganga: 'Maa Ganga',
    Universal: 'Universal',
  },
  categories: {
    Bhajan: 'Bhajan',
    'Soul Lyrics': 'Soul Lyrics',
    Aarti: 'Aarti',
    Stotra: 'Stotra',
    Mantra: 'Mantra',
  },
  moods: {
    'Soul-Touching': 'Soul-Touching',
    'Morning Prarthana': 'Morning Prarthana',
    'Evening Aarti': 'Evening Aarti',
    'Deep Meditation': 'Deep Meditation',
    'Devotional Joy': 'Devotional Joy',
    'Brahma Muhurta': 'Brahma Muhurta (Dawn Suprabhatam)',
    'Sharanagati (Surrender)': 'Sharanagati (Total Surrender)',
    'Viraha Bhakti (Longing)': 'Viraha Bhakti (Divine Longing)',
    'Vatsalya (Childlike)': 'Vatsalya (Childlike & Playful)',
    'Veera & Shakti': 'Veera & Shakti (Courage & Protection)',
    'Festive Sankirtan': 'Festive Sankirtan (Utsavam)',
    'Shanti & Healing': 'Shanti & Healing (Inner Peace)',
    'Ekanta Seva (Lullaby)': 'Ekanta Seva (Night Lullaby)',
    'Guru Vandana': 'Guru Vandana & Gratitude',
    // The 9 Navarasas
    Shringara: 'Shringara — Love, Romance & Beauty',
    Hasya: 'Hasya — Joy, Humor & Playfulness',
    Karuna: 'Karuna — Pathos, Grief & Compassion',
    Raudra: 'Raudra — Fury, Anger & Intensity',
    Veera: 'Veera — Heroism, Courage & Pride',
    Bhayanaka: 'Bhayanaka — Fear, Anxiety & Dread',
    Bibhatsa: 'Bibhatsa — Disgust, Aversion & Detachment',
    Adbhuta: 'Adbhuta — Wonder, Awe & Amazement',
    Shanta: 'Shanta — Peace, Calm & Serenity',
    // The 5 Pancha Bhavas
    'Shanta Bhava': 'Shanta Bhava — Peaceful Contemplation & Stillness',
    'Dasya Bhava': 'Dasya Bhava — Humble Servitude & Surrender',
    'Sakhya Bhava': 'Sakhya Bhava — Friendly Intimacy & Playful Candor',
    'Vatsalya Bhava': 'Vatsalya Bhava — Parental & Childlike Affection',
    'Madhurya Bhava': 'Madhurya Bhava — Deep Romantic Longing & Devotion',
    // The 8 Ashtanayika Bhavas
    Vasakasajja: 'Vasakasajja — Joyful Anticipation',
    Virahotkanthita: 'Virahotkanthita — Restless Distress from Separation',
    Svadhinabhartruka: 'Svadhinabhartruka — Confident Contentment in Devotion',
    Kalahantarita: 'Kalahantarita — Remorse After a Quarrel',
    Khandita: 'Khandita — Hurt & Anger from Neglect',
    Vipralabdha: 'Vipralabdha — Disappointment in Waiting',
    Proshitabhartruka: 'Proshitabhartruka — Quiet Sorrow in Absence',
    Abhisarika: 'Abhisarika — Courageous Quest for the Beloved',
    // The 33 Vyabhichari Bhavas
    Nirveda: 'Nirveda — Detachment or Despair',
    Glani: 'Glani — Exhaustion or Weakness',
    Shanka: 'Shanka — Doubt or Apprehension',
    Asuya: 'Asuya — Envy or Jealousy',
    Mada: 'Mada — Intoxication or Spiritual Ecstasy',
    Shrama: 'Shrama — Fatigue',
    Alasya: 'Alasya — Languor or Laziness',
    Dainya: 'Dainya — Helplessness or Humility',
    Chinta: 'Chinta — Anxious Reflection or Worry',
    Moha: 'Moha — Bewilderment or Infatuation',
    Smriti: 'Smriti — Fond Remembrance',
    Dhriti: 'Dhriti — Contentment or Steadiness',
    Vreeda: 'Vreeda — Shyness or Modesty',
    Chapalata: 'Chapalata — Playful Restlessness',
    Harsha: 'Harsha — Sudden Joy or Thrill',
    Avega: 'Avega — Agitation or Excitement',
    Jadata: 'Jadata — Stunned Stillness or Stupor',
    Garva: 'Garva — Noble Pride',
    Vishada: 'Vishada — Dejection or Sadness',
    Autsukya: 'Autsukya — Eager Longing',
    Nidra: 'Nidra — Drowsiness',
    Apasmara: 'Apasmara — Fainting or Loss of Control',
    Supta: 'Supta — Dreaming State',
    Vibodha: 'Vibodha — Awakening or Realization',
    Amarsha: 'Amarsha — Indignation or Impatience',
    Avahittha: 'Avahittha — Concealing True Feelings',
    Ugrata: 'Ugrata — Fierceness or Severity',
    Mati: 'Mati — Clarity or Conviction',
    Vyadhi: 'Vyadhi — Agony or Illness',
    Unmada: 'Unmada — Divine Madness or Frenzy',
    Marana: 'Marana — Ultimate Surrender or End',
    Trasa: 'Trasa — Startled Fright',
    Vitarka: 'Vitarka — Questioning or Deliberation',
  },
};

type PartialTranslations = Partial<
  Omit<UITranslations, 'deities' | 'categories' | 'moods'>
> & {
  deities?: Partial<Record<Deity, string>>;
  categories?: Partial<Record<BhajanCategory, string>>;
  moods?: Partial<Record<DevotionalMood, string>>;
};

const OVERRIDES: Partial<Record<LanguageCode, PartialTranslations>> = {
  hi: {
    navLibrary: 'संग्रह',
    navDeities: 'देवी-देवता',
    navCollections: 'भाव संकलन',
    navSaved: 'सहेजे गए',
    publishBhajan: 'भजन जोड़ें',
    heroKicker: 'सनातन धर्म · सार्वजनिक भक्ति संग्रह',
    heroHeadline: 'पावन भजन और हृदयस्पर्शी भक्ति गीत',
    heroDescription:
      'सनातन धर्म के दिव्य भजन, स्तोत्र, संध्या आरती और हृदय को छू लेने वाले भक्ति गीतों का शांत व खुला संग्रह—हिन्दी, अंग्रेज़ी और सभी भारतीय भाषाओं में।',
    exploreLibrary: 'भजन संग्रह देखें',
    readFeatured: 'प्रमुख भजन पढ़ें',
    dailyContemplation: 'दैनिक चिंतन',
    emblemSubtitle: 'नए भजनों और पावन गीतों के लिए @OnlyDevotional9 को फ़ॉलो करें।',
    publicHymns: 'सार्वजनिक भजन',
    followersLabel: 'फ़ॉलोअर्स',
    followerSingular: 'फ़ॉलोअर',
    freeAccess: 'निःशुल्क सार्वजनिक प्रवेश',
    scriptAndTranslit: 'सभी भारतीय भाषाएँ और अंग्रेज़ी',
    follow: 'फ़ॉलो करें',
    following: 'फ़ॉलो किया',
    bellAll: 'सूचना चालू',
    bellMuted: 'सूचना बंद',
    searchPlaceholder: 'भजन, गीत, देवता या संत खोजें...',
    allDeities: 'सभी देवता',
    allForms: 'सभी',
    clearFilters: 'फ़िल्टर हटाएँ',
    paperLight: 'प्रातः (हल्का)',
    eveningDark: 'संध्या (गहरा)',
    translateWebsite: 'भाषा बदलें',
    featuredLabel: 'विशेष भक्ति भजन',
    readFullLyrics: 'पूरा भजन पढ़ें',
    read: 'पढ़ें',
    save: 'सहेजें',
    savedLabel: 'सहेजा गया',
    minChant: 'मिनट पाठ',
    backToLibrary: 'संग्रह पर लौटें',
    copyLyrics: 'बोल कॉपी करें',
    copied: 'कॉपी हुआ',
    shareLink: 'लिंक साझा करें',
    linkCopied: 'लिंक कॉपी हुआ',
    sideBySide: 'दोनों साथ',
    originalScript: 'मूल लिपि',
    transliteration: 'लिप्यंतरण',
    meaning: 'भावार्थ',
    autoScroll: 'ऑटो-स्क्रॉल',
    pauseScroll: 'स्क्रॉल रोकें',
    hymnDetails: 'भजन विवरण',
    reflections: 'भक्तों के भाव',
    postReflection: 'भाव साझा करें',
    signInToReflect: 'भाव लिखने हेतु साइन इन',
    continueReading: 'और पढ़ें',
    translatingNotice: 'हिन्दी में अनुवाद हो रहा है',
    translatedNotice: 'हिन्दी अनुवादित संस्करण',
    retryTranslation: 'पुनः प्रयास करें',
    browseByDeity: 'देवी-देवता अनुसार',
    devotionalCollections: 'भक्ति संकलन',
    savedBhajans: 'सहेजे गए भजन',
    shareWebsite: 'वेबसाइट साझा करें',
    websiteLinkCopied: 'वेबसाइट लिंक कॉपी हुआ',
    deities: {
      Shiva: 'शिव',
      Krishna: 'कृष्ण',
      Rama: 'राम',
      Devi: 'देवी',
      Hanuman: 'हनुमान',
      Ganesha: 'गणेश',
      Vishnu: 'विष्णु',
      Lakshmi: 'लक्ष्मी',
      Saraswati: 'सरस्वती',
      Murugan: 'मुरुगन (कार्तिकेय)',
      Ayyappa: 'अय्यप्पा',
      Surya: 'सूर्य देव',
      Narasimha: 'नरसिंह',
      Venkateswara: 'वेंकटेश्वर (बालाजी)',
      Universal: 'सर्वव्यापी',
    },
    categories: {
      Bhajan: 'भजन',
      'Soul Lyrics': 'हृदयस्पर्शी गीत',
      Aarti: 'आरती',
      Stotra: 'स्तोत्र',
      Mantra: 'मंत्र',
    },
    moods: {
      'Soul-Touching': 'हृदयस्पर्शी भक्ति',
      'Morning Prarthana': 'प्रातः प्रार्थना',
      'Evening Aarti': 'संध्या आरती',
      'Deep Meditation': 'गहन ध्यान',
      'Devotional Joy': 'भक्ति आनंद',
    },
  },
  te: {
    navLibrary: 'గ్రంథాలయం',
    navDeities: 'దైవాలు',
    navCollections: 'సంకలనాలు',
    navSaved: 'సేవ్ చేసినవి',
    publishBhajan: 'భజన జోడించు',
    heroKicker: 'సనాతన ధర్మం · ప్రజా భక్తి నిలయం',
    heroHeadline: 'పవిత్ర భజనలు & హృదయాన్ని తాకే భక్తి గీతాలు',
    heroDescription:
      'సనాతన ధర్మం యొక్క పవిత్ర భజనలు, స్తోత్రాలు, హారతులు మరియు హృదయాన్ని తాకే భక్తి పాటల సాహిత్యం—తెలుగు, ఇంగ్లీష్ మరియు అన్ని భారతీయ భాషలలో.',
    exploreLibrary: 'భజనల గ్రంథాలయం చూడండి',
    readFeatured: 'ప్రముఖ భజన చదవండి',
    dailyContemplation: 'రోజువారీ ధ్యానం',
    emblemSubtitle: 'కొత్త భజనలు మరియు భక్తి గీతాల కోసం @OnlyDevotional9 ను ఫాలో అవ్వండి.',
    publicHymns: 'భక్తి గీతాలు',
    followersLabel: 'ఫాలోవర్లు',
    followerSingular: 'ఫాలోవర్',
    freeAccess: 'ఉచిత ప్రజా వేదిక',
    scriptAndTranslit: 'అన్ని భారతీయ భాషలు & ఇంగ్లీష్',
    follow: 'ఫాలో అవ్వండి',
    following: 'ఫాలో అవుతున్నారు',
    bellAll: 'అలర్ట్‌లు ఆన్',
    bellMuted: 'అలర్ట్‌లు ఆఫ్',
    searchPlaceholder: 'భజనలు, సాహిత్యం, దైవం లేదా కవిని వెతకండి...',
    allDeities: 'అన్ని దైవాలు',
    allForms: 'అన్నీ',
    clearFilters: 'ఫిల్టర్లు తొలగించు',
    paperLight: 'పగటి వెలుగు',
    eveningDark: 'సంధ్యా చీకటి',
    translateWebsite: 'భాష మార్చు',
    featuredLabel: 'ప్రత్యేక భక్తి గీతం',
    readFullLyrics: 'పూర్తి సాహిత్యం చదవండి',
    read: 'చదవండి',
    save: 'సేవ్',
    savedLabel: 'సేవ్ అయింది',
    minChant: 'నిమి. పఠనం',
    backToLibrary: 'గ్రంథాలయానికి తిరిగి వెళ్ళు',
    copyLyrics: 'సాహిత్యం కాపీ',
    copied: 'కాపీ అయింది',
    shareLink: 'లింక్ షేర్',
    linkCopied: 'లింక్ కాపీ అయింది',
    sideBySide: 'పక్కపక్కనే',
    originalScript: 'మూల లిపి',
    transliteration: 'ఉచ్చారణ',
    meaning: 'భావార్థం',
    autoScroll: 'ఆటో-స్క్రోల్',
    pauseScroll: 'స్క్రోల్ ఆపు',
    hymnDetails: 'గీత వివరాలు',
    reflections: 'భక్తుల భావాలు',
    postReflection: 'ప్రార్థన పంచుకోండి',
    signInToReflect: 'రాయడానికి సైన్ ఇన్',
    continueReading: 'మరిన్ని చదవండి',
    translatingNotice: 'తెలుగులోకి అనువదిస్తోంది',
    translatedNotice: 'తెలుగు అనువాద ప్రతి',
    retryTranslation: 'మళ్లీ ప్రయత్నించండి',
    browseByDeity: 'దైవం వారీగా చూడండి',
    devotionalCollections: 'భక్తి సంకలనాలు',
    savedBhajans: 'సేవ్ చేసిన భజనలు',
    shareWebsite: 'వెబ్‌సైట్ షేర్ చేయండి',
    websiteLinkCopied: 'వెబ్‌సైట్ లింక్ కాపీ అయింది',
    deities: {
      Shiva: 'శివుడు',
      Krishna: 'కృష్ణుడు',
      Rama: 'రాముడు',
      Devi: 'దేవి',
      Hanuman: 'హనుమాన్',
      Ganesha: 'వినాయకుడు',
      Universal: 'విశ్వం',
    },
    categories: {
      Bhajan: 'భజన',
      'Soul Lyrics': 'హృదయ గీతం',
      Aarti: 'హారతి',
      Stotra: 'స్తోత్రం',
      Mantra: 'మంత్రం',
    },
    moods: {
      'Soul-Touching': 'హృదయస్పర్శి భక్తి',
      'Morning Prarthana': 'ఉదయ ప్రార్థన',
      'Evening Aarti': 'సంధ్యా హారతి',
      'Deep Meditation': 'గాఢ ధ్యానం',
      'Devotional Joy': 'భక్తి ఆనందం',
    },
  },
  ta: {
    navLibrary: 'நூலகம்',
    navDeities: 'தெய்வங்கள்',
    navCollections: 'தொகுப்புகள்',
    navSaved: 'சேமித்தவை',
    publishBhajan: 'பஜன் சேர்க்க',
    heroKicker: 'சனாதன தர்மம் · பொது பக்தி களஞ்சியம்',
    heroHeadline: 'புனித பஜன்கள் & மனம் உருக்கும் பக்தி பாடல்கள்',
    heroDescription:
      'சனாதன தர்மத்தின் காலத்தால் அழியாத பஜன்கள், ஸ்தோத்திரங்கள், ஆரத்திகள் மற்றும் உள்ளம் உருக்கும் பக்திப் பாடல்கள்—தமிழ், ஆங்கிலம் மற்றும் அனைத்து இந்திய மொழிகளிலும்.',
    exploreLibrary: 'பஜன் நூலகம் பார்க்க',
    readFeatured: 'சிறப்பு பாடல் படிக்க',
    dailyContemplation: 'தினசரி தியானம்',
    emblemSubtitle: 'புதிய பஜன்கள் மற்றும் பாடல்களுக்கு @OnlyDevotional9 ஐ பின்தொடரவும்.',
    publicHymns: 'பக்தி பாடல்கள்',
    followersLabel: 'பின்தொடர்பவர்கள்',
    followerSingular: 'பின்தொடர்பவர்',
    freeAccess: 'இலவச பொது அணுகல்',
    scriptAndTranslit: 'அனைத்து இந்திய மொழிகள் & ஆங்கிலம்',
    follow: 'பின்தொடரவும்',
    following: 'பின்தொடர்கிறீர்கள்',
    bellAll: 'அறிவிப்பு ஆன்',
    bellMuted: 'அறிவிப்பு ஆஃப்',
    searchPlaceholder: 'பஜன், பாடல் வரிகள், தெய்வம் தேடுங்கள்...',
    allDeities: 'அனைத்து தெய்வங்கள்',
    allForms: 'அனைத்தும்',
    clearFilters: 'வடிகட்டி நீக்கு',
    paperLight: 'பகல் ஒளி',
    eveningDark: 'மாலை இருள்',
    translateWebsite: 'மொழி மாற்று',
    featuredLabel: 'சிறப்பு பக்திப் பாடல்',
    readFullLyrics: 'முழு வரிகள் படிக்க',
    read: 'படிக்க',
    save: 'சேமி',
    savedLabel: 'சேமிக்கப்பட்டது',
    minChant: 'நிமி. பாராயணம்',
    backToLibrary: 'நூலகத்திற்கு திரும்பு',
    copyLyrics: 'வரிகள் நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது',
    shareLink: 'இணைப்பு பகிர்',
    linkCopied: 'இணைப்பு நகலெடுக்கப்பட்டது',
    sideBySide: 'இருபக்கமும்',
    originalScript: 'மூல எழுத்து',
    transliteration: 'ஒலிபெயர்ப்பு',
    meaning: 'பொருள்',
    autoScroll: 'தானியங்கி நகர்வு',
    pauseScroll: 'நிறுத்து',
    hymnDetails: 'பாடல் விவரங்கள்',
    reflections: 'பக்தர்களின் எண்ணங்கள்',
    postReflection: 'பிரார்த்தனை பகிர்',
    signInToReflect: 'பகிர உள்நுழைக',
    continueReading: 'மேலும் படிக்க',
    translatingNotice: 'தமிழில் மொழிபெயர்க்கிறது',
    translatedNotice: 'தமிழ் மொழிபெயர்ப்பு',
    retryTranslation: 'மீண்டும் முயற்சி',
    browseByDeity: 'தெய்வம் வாரியாக',
    devotionalCollections: 'பக்தி தொகுப்புகள்',
    savedBhajans: 'சேமித்த பாடல்கள்',
    shareWebsite: 'இணையதளம் பகிர்',
    websiteLinkCopied: 'இணைப்பு நகலெடுக்கப்பட்டது',
    deities: {
      Shiva: 'சிவன்',
      Krishna: 'கிருஷ்ணர்',
      Rama: 'ராமர்',
      Devi: 'தேவி',
      Hanuman: 'அனுமன்',
      Ganesha: 'விநாயகர்',
      Universal: 'அனைத்துயிர்',
    },
    categories: {
      Bhajan: 'பஜன்',
      'Soul Lyrics': 'மனம் தொடும் பாடல்',
      Aarti: 'ஆரத்தி',
      Stotra: 'ஸ்தோத்திரம்',
      Mantra: 'மந்திரம்',
    },
    moods: {
      'Soul-Touching': 'மனம் உருக்கும் பக்தி',
      'Morning Prarthana': 'காலை பிரார்த்தனை',
      'Evening Aarti': 'மாலை ஆரத்தி',
      'Deep Meditation': 'ஆழ்ந்த தியானம்',
      'Devotional Joy': 'பக்தி ஆனந்தம்',
    },
  },
  kn: {
    navLibrary: 'ಗ್ರಂಥಾಲಯ',
    navDeities: 'ದೇವರುಗಳು',
    navCollections: 'ಸಂಗ್ರಹಗಳು',
    navSaved: 'ಉಳಿಸಿದವು',
    publishBhajan: 'ಭಜನೆ ಸೇರಿಸಿ',
    heroKicker: 'ಸನಾತನ ಧರ್ಮ · ಸಾರ್ವಜನಿಕ ಭಕ್ತಿ ನಿಲಯ',
    heroHeadline: 'ಪವಿತ್ರ ಭಜನೆಗಳು ಮತ್ತು ಹೃದಯಸ್ಪರ್ಶಿ ಭಕ್ತಿ ಗೀತೆಗಳು',
    heroDescription:
      'ಸನಾತನ ಧರ್ಮದ ಶಾಶ್ವತ ಭಜನೆಗಳು, ಸ್ತೋತ್ರಗಳು, ಆರತಿಗಳು ಮತ್ತು ಹೃದಯ ತಟ್ಟುವ ಭಕ್ತಿ ಗೀತೆಗಳು—ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಎಲ್ಲಾ ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ.',
    exploreLibrary: 'ಭಜನೆ ಸಂಗ್ರಹ ನೋಡಿ',
    readFeatured: 'ವಿಶೇಷ ಭಜನೆ ಓದಿ',
    dailyContemplation: 'ದೈನಂದಿನ ಚಿಂತನೆ',
    emblemSubtitle: 'ಹೊಸ ಭಜನೆಗಳು ಮತ್ತು ಗೀತೆಗಳಿಗಾಗಿ @OnlyDevotional9 ಫಾಲೋ ಮಾಡಿ.',
    publicHymns: 'ಭಕ್ತಿ ಗೀತೆಗಳು',
    followersLabel: 'ಫಾಲೋವರ್ಸ್',
    followerSingular: 'ಫಾಲೋವರ್',
    freeAccess: 'ಉಚಿತ ಸಾರ್ವಜನಿಕ ಪ್ರವೇಶ',
    scriptAndTranslit: 'ಎಲ್ಲಾ ಭಾರತೀಯ ಭಾಷೆಗಳು ಮತ್ತು ಇಂಗ್ಲಿಷ್',
    follow: 'ಫಾಲೋ ಮಾಡಿ',
    following: 'ಫಾಲೋ ಮಾಡಿದ್ದೀರಿ',
    bellAll: 'ಸೂಚನೆ ಆನ್',
    bellMuted: 'ಸೂಚನೆ ಆಫ್',
    searchPlaceholder: 'ಭಜನೆ, ಸಾಹಿತ್ಯ, ದೇವರು ಹುಡುಕಿ...',
    allDeities: 'ಎಲ್ಲಾ ದೇವರುಗಳು',
    allForms: 'ಎಲ್ಲಾ',
    clearFilters: 'ಫಿಲ್ಟರ್ ತೆರವು',
    paperLight: 'ಬೆಳಗಿನ ಬೆಳಕು',
    eveningDark: 'ಸಂಜೆಯ ಕತ್ತಲು',
    translateWebsite: 'ಭಾಷೆ ಬದಲಿಸಿ',
    featuredLabel: 'ವಿಶೇಷ ಭಕ್ತಿ ಗೀತೆ',
    readFullLyrics: 'ಪೂರ್ಣ ಸಾಹಿತ್ಯ ಓದಿ',
    read: 'ಓದಿ',
    save: 'ಉಳಿಸಿ',
    savedLabel: 'ಉಳಿಸಲಾಗಿದೆ',
    minChant: 'ನಿಮಿಷ ಪಠಣ',
    backToLibrary: 'ಗ್ರಂಥಾಲಯಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    copyLyrics: 'ಸಾಹಿತ್ಯ ನಕಲಿಸಿ',
    copied: 'ನಕಲಿಸಲಾಗಿದೆ',
    shareLink: 'ಲಿಂಕ್ ಹಂಚಿ',
    linkCopied: 'ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ',
    sideBySide: 'ಪಕ್ಕಪಕ್ಕದಲ್ಲಿ',
    originalScript: 'ಮೂಲ ಲಿಪಿ',
    transliteration: 'ಉಚ್ಚಾರಣೆ',
    meaning: 'ಅರ್ಥ',
    autoScroll: 'ಸ್ವಯಂ ಸ್ಕ್ರೋಲ್',
    pauseScroll: 'ನಿಲ್ಲಿಸಿ',
    hymnDetails: 'ಗೀತೆಯ ವಿವರಗಳು',
    reflections: 'ಭಕ್ತರ ಭಾವನೆಗಳು',
    postReflection: 'ಪ್ರಾರ್ಥನೆ ಹಂಚಿಕೊಳ್ಳಿ',
    signInToReflect: 'ಬರೆಯಲು ಸೈನ್ ಇನ್',
    continueReading: 'ಮುಂದುವರಿಸಿ',
    translatingNotice: 'ಕನ್ನಡಕ್ಕೆ ಅನುವಾದಿಸುತ್ತಿದೆ',
    translatedNotice: 'ಕನ್ನಡ ಅನುವಾದಿತ ಆವೃತ್ತಿ',
    retryTranslation: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    browseByDeity: 'ದೇವರ ಪ್ರಕಾರ',
    devotionalCollections: 'ಭಕ್ತಿ ಸಂಗ್ರಹಗಳು',
    savedBhajans: 'ಉಳಿಸಿದ ಭಜನೆಗಳು',
    shareWebsite: 'ವೆಬ್‌ಸೈಟ್ ಹಂಚಿಕೊಳ್ಳಿ',
    websiteLinkCopied: 'ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ',
    deities: {
      Shiva: 'ಶಿವ',
      Krishna: 'ಕೃಷ್ಣ',
      Rama: 'ರಾಮ',
      Devi: 'ದೇವಿ',
      Hanuman: 'ಹನುಮಾನ್',
      Ganesha: 'ಗಣೇಶ',
      Universal: 'ವಿಶ್ವ',
    },
    categories: {
      Bhajan: 'ಭಜನೆ',
      'Soul Lyrics': 'ಹೃದಯ ಗೀತೆ',
      Aarti: 'ಆರತಿ',
      Stotra: 'ಸ್ತೋತ್ರ',
      Mantra: 'ಮಂತ್ರ',
    },
    moods: {
      'Soul-Touching': 'ಹೃದಯಸ್ಪರ್ಶಿ ಭಕ್ತಿ',
      'Morning Prarthana': 'ಬೆಳಗಿನ ಪ್ರಾರ್ಥನೆ',
      'Evening Aarti': 'ಸಂಜೆಯ ಆರತಿ',
      'Deep Meditation': 'ಆಳವಾದ ಧ್ಯಾನ',
      'Devotional Joy': 'ಭಕ್ತಿ ಆನಂದ',
    },
  },
  ml: {
    navLibrary: 'ശേഖരം',
    navDeities: 'ദേവതകൾ',
    navCollections: 'സമാഹാരങ്ങൾ',
    navSaved: 'സൂക്ഷിച്ചവ',
    publishBhajan: 'ഭജൻ ചേർക്കുക',
    heroKicker: 'സനാതന ധർമ്മം · പൊതു ഭക്തി സങ്കേതം',
    heroHeadline: 'പവിത്ര ഭജനകളും ഹൃദയസ്പർശിയായ ഭക്തിഗാനങ്ങളും',
    heroDescription:
      'സനാതന ധർമ്മത്തിലെ നിത്യമായ ഭജനകൾ, സ്തോത്രങ്ങൾ, ആരതികൾ, ഹൃദയം തൊടുന്ന ഭക്തിഗാനങ്ങൾ—മലയാളം, ഇംഗ്ലീഷ്, എല്ലാ ഇന്ത്യൻ ഭാഷകളിലും.',
    exploreLibrary: 'ഭജൻ ശേഖരം കാണുക',
    readFeatured: 'പ്രധാന ഭജൻ വായിക്കുക',
    dailyContemplation: 'നിത്യ ചിന്തനം',
    emblemSubtitle: 'പുതിയ ഭജനകൾക്കായി @OnlyDevotional9 ഫോളോ ചെയ്യുക.',
    publicHymns: 'ഭക്തിഗീതങ്ങൾ',
    followersLabel: 'ഫോളോവേഴ്സ്',
    followerSingular: 'ഫോളോവർ',
    freeAccess: 'സൗജന്യ പൊതു പ്രവേശനം',
    scriptAndTranslit: 'എല്ലാ ഇന്ത്യൻ ഭാഷകളും ഇംഗ്ലീഷും',
    follow: 'ഫോളോ ചെയ്യുക',
    following: 'ഫോളോ ചെയ്യുന്നു',
    bellAll: 'അറിയിപ്പ് ഓൺ',
    bellMuted: 'അറിയിപ്പ് ഓഫ്',
    searchPlaceholder: 'ഭജനകൾ, വരികൾ, ദേവത തിരയുക...',
    allDeities: 'എല്ലാ ദേവതകളും',
    allForms: 'എല്ലാം',
    clearFilters: 'ഫിൽട്ടർ നീക്കുക',
    paperLight: 'പ്രഭാതം',
    eveningDark: 'സന്ധ്യ',
    translateWebsite: 'ഭാഷ മാറ്റുക',
    featuredLabel: 'പ്രത്യേക ഭക്തിഗീതം',
    readFullLyrics: 'മുഴുവൻ വരികൾ വായിക്കുക',
    read: 'വായിക്കുക',
    save: 'സൂക്ഷിക്കുക',
    savedLabel: 'സൂക്ഷിച്ചു',
    minChant: 'മിനിറ്റ് പാരായണം',
    backToLibrary: 'ശേഖരത്തിലേക്ക് മടങ്ങുക',
    copyLyrics: 'വരികൾ പകർത്തുക',
    copied: 'പകർത്തി',
    shareLink: 'ലിങ്ക് പങ്കിടുക',
    linkCopied: 'ലിങ്ക് പകർത്തി',
    sideBySide: 'രണ്ടും ഒരുമിച്ച്',
    originalScript: 'മൂല ലിപി',
    transliteration: 'ഉച്ചാരണം',
    meaning: 'അർത്ഥം',
    autoScroll: 'ഓട്ടോ-സ്ക്രോൾ',
    pauseScroll: 'നിർത്തുക',
    hymnDetails: 'വിശദാംശങ്ങൾ',
    reflections: 'ഭക്തരുടെ പ്രാർത്ഥനകൾ',
    postReflection: 'പ്രാർത്ഥന പങ്കിടുക',
    signInToReflect: 'എഴുതാൻ സൈൻ ഇൻ',
    continueReading: 'തുടർന്ന് വായിക്കുക',
    translatingNotice: 'മലയാളത്തിലേക്ക് വിവർത്തനം ചെയ്യുന്നു',
    translatedNotice: 'മലയാളം വിവർത്തനം',
    retryTranslation: 'വീണ്ടും ശ്രമിക്കുക',
    browseByDeity: 'ദേവത അനുസരിച്ച്',
    devotionalCollections: 'ഭക്തി സമാഹാരങ്ങൾ',
    savedBhajans: 'സൂക്ഷിച്ച ഭജനകൾ',
    shareWebsite: 'വെബ്സൈറ്റ് പങ്കിടുക',
    websiteLinkCopied: 'ലിങ്ക് പകർത്തി',
    deities: {
      Shiva: 'ശിവൻ',
      Krishna: 'കൃഷ്ണൻ',
      Rama: 'രാമൻ',
      Devi: 'ദേവി',
      Hanuman: 'ഹനുമാൻ',
      Ganesha: 'ഗണപതി',
      Universal: 'വിശ്വം',
    },
    categories: {
      Bhajan: 'ഭജൻ',
      'Soul Lyrics': 'ഹൃദയഗീതം',
      Aarti: 'ആരതി',
      Stotra: 'സ്തോത്രം',
      Mantra: 'മന്ത്രം',
    },
    moods: {
      'Soul-Touching': 'ഹൃദയസ്പർശി',
      'Morning Prarthana': 'പ്രഭാത പ്രാർത്ഥന',
      'Evening Aarti': 'സന്ധ്യാ ആരതി',
      'Deep Meditation': 'ഗാഢ ധ്യാനം',
      'Devotional Joy': 'ഭക്തി ആനന്ദം',
    },
  },
  mr: {
    navLibrary: 'संग्रह',
    navDeities: 'देवता',
    navCollections: 'संकलन',
    navSaved: 'जतन केलेले',
    publishBhajan: 'भजन जोडा',
    heroKicker: 'सनातन धर्म · सार्वजनिक भक्ती संग्रह',
    heroHeadline: 'पावन भजने आणि हृदयस्पर्शी भक्तीगीते',
    heroDescription:
      'सनातन धर्मातील चिरंतन भजने, स्तोत्रे, आरत्या आणि मनाला भिडणारी भक्तीगीते—मराठी, इंग्रजी आणि सर्व भारतीय भाषांमध्ये.',
    exploreLibrary: 'भजन संग्रह पहा',
    readFeatured: 'विशेष भजन वाचा',
    dailyContemplation: 'दैनिक चिंतन',
    emblemSubtitle: 'नवीन भजनांसाठी @OnlyDevotional9 ला फॉलो करा.',
    publicHymns: 'सार्वजनिक भजने',
    followersLabel: 'फॉलोअर्स',
    followerSingular: 'फॉलोअर',
    follow: 'फॉलो करा',
    following: 'फॉलो केले',
    bellAll: 'सूचना चालू',
    bellMuted: 'सूचना बंद',
    searchPlaceholder: 'भजन, आरती, देवता किंवा संत शोधा...',
    allDeities: 'सर्व देवता',
    allForms: 'सर्व',
    translateWebsite: 'भाषा निवडा',
    readFullLyrics: 'पूर्ण भजन वाचा',
    read: 'वाचा',
    save: 'जतन करा',
    savedLabel: 'जतन केले',
    backToLibrary: 'संग्रहाकडे परत जा',
    translatingNotice: 'मराठीत भाषांतर सुरू आहे',
    translatedNotice: 'मराठी आवृत्ती',
    browseByDeity: 'देवतेनुसार पहा',
    devotionalCollections: 'भक्ती संकलन',
    savedBhajans: 'जतन केलेली भजने',
    deities: {
      Shiva: 'शिव',
      Krishna: 'कृष्ण',
      Rama: 'राम',
      Devi: 'देवी',
      Hanuman: 'हनुमान',
      Ganesha: 'गणेश',
      Universal: 'विश्व',
    },
  },
  gu: {
    navLibrary: 'સંગ્રહ',
    navDeities: 'દેવી-દેવતા',
    navCollections: 'સંકલન',
    navSaved: 'સાચવેલા',
    publishBhajan: 'ભજન ઉમેરો',
    heroKicker: 'સનાતન ધર્મ · જાહેર ભક્તિ સંગ્રહ',
    heroHeadline: 'પાવન ભજનો અને હૃદયસ્પર્શી ભક્તિ ગીતો',
    heroDescription:
      'સનાતન ધર્મના ચિરંતન ભજનો, સ્તોત્રો, આરતી અને હૃદયને સ્પર્શતા ભક્તિ ગીતો—ગુજરાતી, અંગ્રેજી અને તમામ ભારતીય ભાષાઓમાં.',
    exploreLibrary: 'ભજન સંગ્રહ જુઓ',
    readFeatured: 'ખાસ ભજન વાંચો',
    dailyContemplation: 'દૈનિક ચિંતન',
    publicHymns: 'જાહેર ભજનો',
    followersLabel: 'ફોલોઅર્સ',
    followerSingular: 'ફોલોઅર',
    follow: 'ફોલો કરો',
    following: 'ફોલો કર્યું',
    searchPlaceholder: 'ભજન, ગીત, દેવતા શોધો...',
    allDeities: 'બધા દેવતા',
    allForms: 'બધા',
    translateWebsite: 'ભાષા બદલો',
    readFullLyrics: 'સંપૂર્ણ ભજન વાંચો',
    read: 'વાંચો',
    backToLibrary: 'સંગ્રહ પર પાછા જાઓ',
    translatingNotice: 'ગુજરાતીમાં અનુવાદ થઈ રહ્યો છે',
    translatedNotice: 'ગુજરાતી અનુવાદિત આવૃત્તિ',
    browseByDeity: 'દેવતા પ્રમાણે',
    devotionalCollections: 'ભક્તિ સંકલન',
    savedBhajans: 'સાચવેલા ભજનો',
    deities: {
      Shiva: 'શિવ',
      Krishna: 'કૃષ્ણ',
      Rama: 'રામ',
      Devi: 'દેવી',
      Hanuman: 'હનુમાન',
      Ganesha: 'ગણેશ',
      Universal: 'વિશ્વ',
    },
  },
  bn: {
    navLibrary: 'সংগ্রহ',
    navDeities: 'দেবদেবী',
    navCollections: 'সংকলন',
    navSaved: 'সংরক্ষিত',
    publishBhajan: 'ভজন যোগ করুন',
    heroKicker: 'সনাতন ধর্ম · সর্বজনীন ভক্তি সংগ্রহ',
    heroHeadline: 'পবিত্র ভজন ও হৃদয়স্পর্শী ভক্তিমূলক গান',
    heroDescription:
      'সনাতন ধর্মের চিরন্তন ভজন, স্তোত্র, আরতি এবং হৃদয়ছোঁয়া ভক্তিমূলক গানের কথা—বাংলা, ইংরেজি ও সকল ভারতীয় ভাষায়।',
    exploreLibrary: 'ভজন সংগ্রহ দেখুন',
    readFeatured: 'বিশেষ ভজন পড়ুন',
    dailyContemplation: 'দৈনিক চিন্তা',
    publicHymns: 'ভক্তিমূলক গীত',
    followersLabel: 'অনুসারী',
    followerSingular: 'অনুসারী',
    follow: 'ফলো করুন',
    following: 'ফলো করছেন',
    searchPlaceholder: 'ভজন, গানের কথা, দেবতা খুঁজুন...',
    allDeities: 'সকল দেবতা',
    allForms: 'সকল',
    translateWebsite: 'ভাষা পরিবর্তন',
    readFullLyrics: 'সম্পূর্ণ ভজন পড়ুন',
    read: 'পড়ুন',
    backToLibrary: 'সংগ্রহে ফিরে যান',
    translatingNotice: 'বাংলায় অনুবাদ করা হচ্ছে',
    translatedNotice: 'বাংলা অনূদিত সংস্করণ',
    browseByDeity: 'দেবতা অনুযায়ী',
    devotionalCollections: 'ভক্তি সংকলন',
    savedBhajans: 'সংরক্ষিত ভজন',
    deities: {
      Shiva: 'শিব',
      Krishna: 'কৃষ্ণ',
      Rama: 'রাম',
      Devi: 'দেবী',
      Hanuman: 'হনুমান',
      Ganesha: 'গণেশ',
      Universal: 'সর্বজনীন',
    },
  },
  pa: {
    navLibrary: 'ਸੰਗ੍ਰਹਿ',
    navDeities: 'ਦੇਵੀ-ਦੇਵਤੇ',
    navCollections: 'ਸੰਕਲਨ',
    navSaved: 'ਸੰਭਾਲੇ ਗਏ',
    publishBhajan: 'ਭਜਨ ਜੋੜੋ',
    heroKicker: 'ਸਨਾਤਨ ਧਰਮ · ਜਨਤਕ ਭਗਤੀ ਸੰਗ੍ਰਹਿ',
    heroHeadline: 'ਪਵਿੱਤਰ ਭਜਨ ਅਤੇ ਦਿਲ ਨੂੰ ਛੂਹਣ ਵਾਲੇ ਭਗਤੀ ਗੀਤ',
    heroDescription:
      'ਸਨਾਤਨ ਧਰਮ ਦੇ ਅਮਰ ਭਜਨ, ਸਤੋਤਰ, ਆਰਤੀਆਂ ਅਤੇ ਰੂਹਾਨੀ ਭਗਤੀ ਗੀਤ—ਪੰਜਾਬੀ, ਅੰਗਰੇਜ਼ੀ ਅਤੇ ਸਾਰੀਆਂ ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ।',
    exploreLibrary: 'ਭਜਨ ਸੰਗ੍ਰਹਿ ਵੇਖੋ',
    readFeatured: 'ਖਾਸ ਭਜਨ ਪੜ੍ਹੋ',
    publicHymns: 'ਭਗਤੀ ਗੀਤ',
    followersLabel: 'ਫਾਲੋਅਰਜ਼',
    followerSingular: 'ਫਾਲੋਅਰ',
    follow: 'ਫਾਲੋ ਕਰੋ',
    following: 'ਫਾਲੋ ਕੀਤਾ',
    searchPlaceholder: 'ਭਜਨ, ਗੀਤ, ਦੇਵਤਾ ਖੋਜੋ...',
    allDeities: 'ਸਾਰੇ ਦੇਵਤੇ',
    allForms: 'ਸਾਰੇ',
    translateWebsite: 'ਭਾਸ਼ਾ ਬਦਲੋ',
    readFullLyrics: 'ਪੂਰਾ ਭਜਨ ਪੜ੍ਹੋ',
    read: 'ਪੜ੍ਹੋ',
    backToLibrary: 'ਸੰਗ੍ਰਹਿ ਤੇ ਵਾਪਸ ਜਾਓ',
    translatingNotice: 'ਪੰਜਾਬੀ ਵਿੱਚ ਅਨੁਵਾਦ ਹੋ ਰਿਹਾ ਹੈ',
    translatedNotice: 'ਪੰਜਾਬੀ ਅਨੁਵਾਦ',
    browseByDeity: 'ਦੇਵਤੇ ਅਨੁਸਾਰ',
    devotionalCollections: 'ਭਗਤੀ ਸੰਕਲਨ',
    savedBhajans: 'ਸੰਭਾਲੇ ਭਜਨ',
  },
  or: {
    navLibrary: 'ସଂଗ୍ରହ',
    navDeities: 'ଦେବାଦେବୀ',
    navCollections: 'ସଙ୍କଳନ',
    navSaved: 'ସଂରକ୍ଷିତ',
    publishBhajan: 'ଭଜନ ଯୋଗ କରନ୍ତୁ',
    heroKicker: 'ସନାତନ ଧର୍ମ · ସାର୍ବଜନୀନ ଭକ୍ତି ସଂଗ୍ରହ',
    heroHeadline: 'ପବିତ୍ର ଭଜନ ଓ ହୃଦୟସ୍ପର୍ଶୀ ଭକ୍ତି ଗୀତ',
    heroDescription:
      'ସନାତନ ଧର୍ମର ଚିରନ୍ତନ ଭଜନ, ସ୍ତୋତ୍ର, ଆରତୀ ଏବଂ ହୃଦୟସ୍ପର୍ଶୀ ଭକ୍ତି ଗୀତ—ଓଡ଼ିଆ, ଇଂରାଜୀ ଏବଂ ସମସ୍ତ ଭାରତୀୟ ଭାଷାରେ।',
    exploreLibrary: 'ଭଜନ ସଂଗ୍ରହ ଦେଖନ୍ତୁ',
    publicHymns: 'ଭକ୍ତି ଗୀତ',
    followersLabel: 'ଫଲୋଅର୍ସ',
    followerSingular: 'ଫଲୋଅର୍',
    follow: 'ଫଲୋ କରନ୍ତୁ',
    following: 'ଫଲୋ କରିଛନ୍ତି',
    translateWebsite: 'ଭାଷା ବଦଳାନ୍ତୁ',
    readFullLyrics: 'ସମ୍ପୂର୍ଣ୍ଣ ଭଜନ ପଢ଼ନ୍ତୁ',
    read: 'ପଢ଼ନ୍ତୁ',
    backToLibrary: 'ସଂଗ୍ରହକୁ ଫେରନ୍ତୁ',
    translatingNotice: 'ଓଡ଼ିଆରେ ଅନୁବାଦ ହେଉଛି',
    translatedNotice: 'ଓଡ଼ିଆ ସଂସ୍କରଣ',
  },
  as: {
    navLibrary: 'সংগ্ৰহ',
    navDeities: 'দেৱ-দেৱী',
    navCollections: 'সংকলন',
    navSaved: 'সংৰক্ষিত',
    publishBhajan: 'ভজন যোগ কৰক',
    heroKicker: 'সনাতন ধৰ্ম · ৰাজহুৱা ভক্তি সংগ্ৰহ',
    heroHeadline: 'পৱিত্ৰ ভজন আৰু হৃদয়স্পৰ্শী ভক্তি গীত',
    heroDescription:
      'সনাতন ধৰ্মৰ চিৰন্তন ভজন, স্তোত্ৰ, আৰতি আৰু হৃদয়স্পৰ্শী ভক্তি গীত—অসমীয়া, ইংৰাজী আৰু সকলো ভাৰতীয় ভাষাত।',
    exploreLibrary: 'ভজন সংগ্ৰহ চাওক',
    publicHymns: 'ভক্তি গীত',
    followersLabel: 'অনুগামী',
    followerSingular: 'অনুগামী',
    follow: 'ফ’ল’ কৰক',
    following: 'ফ’ল’ কৰিছে',
    translateWebsite: 'ভাষা সলনি',
    readFullLyrics: 'সম্পূৰ্ণ ভজন পঢ়ক',
    read: 'পঢ়ক',
    backToLibrary: 'সংগ্ৰহলৈ উভতি যাওক',
    translatingNotice: 'অসমীয়ালৈ অনুবাদ হৈ আছে',
    translatedNotice: 'অসমীয়া সংস্কৰণ',
  },
  sa: {
    navLibrary: 'संग्रहः',
    navDeities: 'देवताः',
    navCollections: 'संकलनानि',
    navSaved: 'संरक्षितानि',
    publishBhajan: 'भजनं योजयतु',
    heroKicker: 'सनातनधर्मः · सार्वजनिकं भक्तिनिकेतनम्',
    heroHeadline: 'पावनानि भजनानि हृदयस्पर्शीनि भक्तिगीतानि च',
    heroDescription:
      'सनातनधर्मस्य शाश्वतानि भजनानि, स्तोत्राणि, आरतयः, भक्तिगीतानि च—संस्कृते, आङ्ग्लभाषायां, सर्वासु भारतीयभाषासु च।',
    exploreLibrary: 'भजनसंग्रहं पश्यतु',
    publicHymns: 'भक्तिगीतानि',
    followersLabel: 'अनुयायिनः',
    followerSingular: 'अनुयायी',
    follow: 'अनुसरतु',
    following: 'अनुसरति',
    translateWebsite: 'भाषां चिनोतु',
    readFullLyrics: 'सम्पूर्णं पठतु',
    read: 'पठतु',
    backToLibrary: 'संग्रहं प्रति गच्छतु',
    translatingNotice: 'संस्कृते अनुवादः प्रचलति',
    translatedNotice: 'संस्कृतसंस्करणम्',
  },
  ur: {
    navLibrary: 'مجموعہ',
    navDeities: 'معبود و عقیدت',
    navCollections: 'منتخب کلام',
    navSaved: 'محفوظ شدہ',
    publishBhajan: 'بھجن شامل کریں',
    heroKicker: 'سناتن دھرم · عوامی بھکتی مرکز',
    heroHeadline: 'مقدس بھجن اور دل کو چھو لینے والے روحانی گیت',
    heroDescription:
      'سناتن دھرم کے لازوال بھجن، استوتر، آرتی اور روحانی گیت—اردو، انگریزی اور تمام ہندوستانی زبانوں میں۔',
    exploreLibrary: 'بھجن لائبریری دیکھیں',
    publicHymns: 'بھکتی گیت',
    followersLabel: 'فالوورز',
    followerSingular: 'فالوور',
    follow: 'فالو کریں',
    following: 'فالو کر رہے ہیں',
    translateWebsite: 'زبان تبدیل کریں',
    readFullLyrics: 'مکمل کلام پڑھیں',
    read: 'پڑھیں',
    backToLibrary: 'مجموعہ پر واپس جائیں',
    translatingNotice: 'اردو میں ترجمہ ہو رہا ہے',
    translatedNotice: 'اردو ترجمہ شدہ نسخہ',
  },
};

const EXTENDED_DEITY_NAMES_BY_LANG: Partial<
  Record<
    LanguageCode,
    Pick<
      Record<Deity, string>,
      'Dattatreya' | 'Kali' | 'Gayatri' | 'Annapurna' | 'Navagraha'
    >
  >
> = {
  hi: {
    Dattatreya: 'दत्तात्रेय',
    Kali: 'माँ काली',
    Gayatri: 'माँ गायत्री',
    Annapurna: 'माँ अन्नपूर्णा',
    Navagraha: 'नवग्रह',
  },
  te: {
    Dattatreya: 'దత్తాత్రేయ',
    Kali: 'మా కాళీ',
    Gayatri: 'గాయత్రీ మాత',
    Annapurna: 'అన్నపూర్ణా దేవి',
    Navagraha: 'నవగ్రహాలు',
  },
  ta: {
    Dattatreya: 'தத்தாத்ரேயர்',
    Kali: 'காளி அம்மன்',
    Gayatri: 'காயத்ரி தேவி',
    Annapurna: 'அன்னபூரணி',
    Navagraha: 'நவக்கிரகம்',
  },
  kn: {
    Dattatreya: 'ದತ್ತಾತ್ರೇಯ',
    Kali: 'ಮಾ ಕಾಳಿ',
    Gayatri: 'ಗಾಯತ್ರಿ ದೇವಿ',
    Annapurna: 'ಅನ್ನಪೂರ್ಣೇಶ್ವರಿ',
    Navagraha: 'ನವಗ್ರಹ',
  },
  ml: {
    Dattatreya: 'ദത്താത്രേയൻ',
    Kali: 'മഹാകാളി',
    Gayatri: 'ഗായത്രി ദേവി',
    Annapurna: 'അന്നപൂർണ്ണേശ്വരി',
    Navagraha: 'നവഗ്രഹങ്ങൾ',
  },
  mr: {
    Dattatreya: 'श्री दत्तात्रेय',
    Kali: 'आई काली',
    Gayatri: 'गायत्री माता',
    Annapurna: 'अन्नपूर्णा देवी',
    Navagraha: 'नवग्रह',
  },
  gu: {
    Dattatreya: 'દત્તાત્રેય',
    Kali: 'મા કાળી',
    Gayatri: 'ગાયત્રી માતા',
    Annapurna: 'અન્નપૂર્ણા માતા',
    Navagraha: 'નવગ્રહ',
  },
  bn: {
    Dattatreya: 'দত্তাত্রেয়',
    Kali: 'মা কালী',
    Gayatri: 'মা গায়ত্রী',
    Annapurna: 'মা অন্নপূর্ণা',
    Navagraha: 'নবগ্রহ',
  },
  pa: {
    Dattatreya: 'ਦੱਤਾਤ੍ਰੇਯ',
    Kali: 'ਮਾਂ ਕਾਲੀ',
    Gayatri: 'ਮਾਂ ਗਾਇਤਰੀ',
    Annapurna: 'ਮਾਂ ਅੰਨਪੂਰਣਾ',
    Navagraha: 'ਨਵਗ੍ਰਹਿ',
  },
  or: {
    Dattatreya: 'ଦତ୍ତାତ୍ରେୟ',
    Kali: 'ମା କାଳୀ',
    Gayatri: 'ମା ଗାୟତ୍ରୀ',
    Annapurna: 'ମା ଅନ୍ନପୂର୍ଣ୍ଣା',
    Navagraha: 'ନବଗ୍ରହ',
  },
  as: {
    Dattatreya: 'দত্তাত্ৰেয়',
    Kali: 'মা কালী',
    Gayatri: 'মা গায়ত্ৰী',
    Annapurna: 'মা অন্নপূৰ্ণা',
    Navagraha: 'নৱগ্ৰহ',
  },
  sa: {
    Dattatreya: 'श्रीदत्तात्रेयः',
    Kali: 'महाकाली',
    Gayatri: 'गायत्री माता',
    Annapurna: 'अन्नपूर्णेश्वरी',
    Navagraha: 'नवग्रहाः',
  },
  ur: {
    Dattatreya: 'دتاتریہ',
    Kali: 'ماں کالی',
    Gayatri: 'گایتری ماتا',
    Annapurna: 'انّ پورنا دیوی',
    Navagraha: 'نو گرہ',
  },
};

export function getTranslations(lang: LanguageCode): UITranslations {
  const override = OVERRIDES[lang];
  const extDeities = EXTENDED_DEITY_NAMES_BY_LANG[lang];
  if (!override && !extDeities) return EN;
  return {
    ...EN,
    ...(override || {}),
    deities: {
      ...EN.deities,
      ...(extDeities || {}),
      ...(override?.deities || {}),
    },
    categories: { ...EN.categories, ...(override?.categories || {}) },
    moods: { ...EN.moods, ...(override?.moods || {}) },
  };
}

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return INDIAN_LANGUAGES.find((l) => l.code === code) || INDIAN_LANGUAGES[0];
}
