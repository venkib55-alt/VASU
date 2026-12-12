import type {
  Bhajan,
  ClassicalMusicMeta,
  Deity,
  DevotionalMood,
  RagaInfo,
  RasaCategory,
  RasaVisualProfile,
  SoundPreset,
} from '../types';

/**
 * Curated Indian classical musicology metadata (Hindustani & Carnatic Ragam, Talam, BPM,
 * Shruti, recommended solo classical instrument, and trending social media hashtags)
 * for every curated devotional composition, plus smart defaults for any community bhajan.
 */
const CURATED_MUSIC_META: Record<string, ClassicalMusicMeta> = {
  'achyutam-keshavam': {
    ragam: 'Raga Bhupali (Carnatic: Mohanam)',
    alternateRagams: ['Raga Yaman / Kalyani', 'Raga Desh'],
    talam: 'Keherwa Tal (8 beats) · Adi Tala',
    bpm: 84,
    tempoLabel: 'Madhya Laya (Soulful & Flowing)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
    recommendedInstrument: 'bansuri',
    hashtags: [
      '#OnlyDevotional9',
      '#AchyutamKeshavam',
      '#KrishnaBhajan',
      '#HareKrishna',
      '#SanatanaDharma',
      '#BhaktiSangeet',
      '#SoulTouchingBhajan',
      '#BhajanLyrics',
      '#RadheKrishna',
      '#MorningBhakti',
    ],
  },
  'payoji-maine-ram-ratan-dhan-payo': {
    ragam: 'Raga Yaman (Carnatic: Kalyani)',
    alternateRagams: ['Raga Bhairavi', 'Raga Pahadi'],
    talam: 'Bhajani Theka / Keherwa (8 beats)',
    bpm: 78,
    tempoLabel: 'Vilambit–Madhya (Heartfelt Surrender)',
    shruti: 'D / Safed 2 (2 Katta)',
    recommendedInstrument: 'santoor',
    hashtags: [
      '#OnlyDevotional9',
      '#RamRatanDhanPayo',
      '#MeeraBhajan',
      '#SantMirabai',
      '#JaiShriRam',
      '#SanatanaDharma',
      '#BhaktiSongs',
      '#SoulfulLyrics',
      '#ClassicalBhajan',
      '#IndianDevotional',
    ],
  },
  'shiv-tandav-stotram': {
    ragam: 'Raga Shivaranjani (Carnatic & Hindustani)',
    alternateRagams: ['Raga Bhairav / Mayamalavagowla', 'Raga Darbari Kanada'],
    talam: 'Adi Tala / Chatusra Ekam (8 beats)',
    bpm: 112,
    tempoLabel: 'Drut Laya (Cosmic & Vigorous)',
    shruti: 'C / Safed 1 (1 Katta)',
    recommendedInstrument: 'mridangam',
    hashtags: [
      '#OnlyDevotional9',
      '#ShivTandavStotram',
      '#HarHarMahadev',
      '#OmNamahShivaya',
      '#Mahadev',
      '#LordShiva',
      '#SanatanaDharma',
      '#SanskritStotra',
      '#ShivaBhakti',
      '#SpiritualVibes',
    ],
  },
  'shri-hanuman-chalisa': {
    ragam: 'Raga Bhairavi (Carnatic: Sindhubhairavi)',
    alternateRagams: ['Raga Kafi / Kharaharapriya', 'Raga Bilawal / Shankarabharanam'],
    talam: 'Keherwa Tal (8 beats) · Chaupai Cadence',
    bpm: 94,
    tempoLabel: 'Madhya Laya (Steady Devotional Chant)',
    shruti: 'D# / Kali 2 (2.5 Katta)',
    recommendedInstrument: 'harmonium',
    hashtags: [
      '#OnlyDevotional9',
      '#HanumanChalisa',
      '#JaiBajrangbali',
      '#JaiHanuman',
      '#SankatMochan',
      '#JaiShriRam',
      '#SanatanaDharma',
      '#MorningPrayer',
      '#BhaktiReels',
      '#DevotionalLyrics',
    ],
  },
  'aigiri-nandini': {
    ragam: 'Raga Revati (Hindustani: Bairagi Bhairav)',
    alternateRagams: ['Raga Hamsadhwani', 'Raga Durga / Shuddha Saveri'],
    talam: 'Khanda Chapu / Keherwa (8 beats)',
    bpm: 108,
    tempoLabel: 'Madhya–Drut (Radiant & Rhythmic)',
    shruti: 'E / Safed 3 (3 Katta)',
    recommendedInstrument: 'veena',
    hashtags: [
      '#OnlyDevotional9',
      '#AigiriNandini',
      '#MahishasuraMardini',
      '#JaiMataDi',
      '#MaaDurga',
      '#NavratriVibes',
      '#ShaktiBhakti',
      '#SanatanaDharma',
      '#SanskritChants',
      '#DeviStotram',
    ],
  },
  'vaishnava-jana-to': {
    ragam: 'Raga Khamaj (Carnatic: Harikambhoji)',
    alternateRagams: ['Raga Desh', 'Raga Yaman / Kalyani'],
    talam: 'Dadra Tal (6 beats) · Rupaka Tala',
    bpm: 74,
    tempoLabel: 'Vilambit–Madhya (Reflective & Gentle)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
    recommendedInstrument: 'sitar',
    hashtags: [
      '#OnlyDevotional9',
      '#VaishnavaJanaTo',
      '#NarsinhMehta',
      '#GujaratiBhajan',
      '#SanatanaDharma',
      '#PeacefulMusic',
      '#SoulTouchingLyrics',
      '#BhaktiMarg',
      '#IndianClassical',
      '#SpiritualQuotes',
    ],
  },
  'shri-krishna-govind-hare-murari': {
    ragam: 'Raga Pahadi (Carnatic: Mohanam)',
    alternateRagams: ['Raga Bhupali', 'Raga Yaman'],
    talam: 'Bhajani Keherwa (8 beats)',
    bpm: 80,
    tempoLabel: 'Madhya Laya (Peaceful Dawn Invocation)',
    shruti: 'D / Safed 2 (2 Katta)',
    recommendedInstrument: 'bansuri',
    hashtags: [
      '#OnlyDevotional9',
      '#ShriKrishnaGovind',
      '#HareMurari',
      '#KrishnaBhakti',
      '#MorningBhajan',
      '#RadheRadhe',
      '#SanatanaDharma',
      '#DevotionalShorts',
      '#BhajanSandhya',
      '#PeacefulBhajan',
    ],
  },
  'om-jai-jagdish-hare': {
    ragam: 'Raga Bilawal (Carnatic: Shankarabharanam)',
    alternateRagams: ['Raga Yaman / Kalyani', 'Raga Khamaj'],
    talam: 'Keherwa Tal (8 beats) · Aarti Cadence',
    bpm: 88,
    tempoLabel: 'Madhya Laya (Congregational Aarti)',
    shruti: 'C / Safed 1 (1 Katta)',
    recommendedInstrument: 'bells',
    hashtags: [
      '#OnlyDevotional9',
      '#OmJaiJagdishHare',
      '#EveningAarti',
      '#SandhyaAarti',
      '#SanatanaDharma',
      '#AartiLyrics',
      '#DailyPrayer',
      '#BhaktiVibes',
      '#HinduDevotional',
      '#TempleVibes',
    ],
  },
  'tumhi-ho-mata-pita-tumhi-ho': {
    ragam: 'Raga Bhairavi (Carnatic: Sindhubhairavi)',
    alternateRagams: ['Raga Shivaranjani', 'Raga Pilu'],
    talam: 'Dadra Tal (6 beats) · Rupaka Tala',
    bpm: 72,
    tempoLabel: 'Vilambit (Tender & Contemplative)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
    recommendedInstrument: 'violin',
    hashtags: [
      '#OnlyDevotional9',
      '#TumhiHoMata',
      '#HeartTouchingBhajan',
      '#PrayerSong',
      '#SanatanaDharma',
      '#DevotionalLyrics',
      '#PeaceOfMind',
      '#BhaktiSangeet',
      '#SpiritualMusic',
      '#SurrenderToGod',
    ],
  },
  'lingashtakam-karpura-gauram': {
    ragam: 'Raga Kalyani / Shivaranjani',
    alternateRagams: ['Raga Bhairav', 'Raga Hamsadhwani'],
    talam: 'Rupak Tal (7 beats) · Tisra Eka',
    bpm: 68,
    tempoLabel: 'Vilambit (Meditative Evening Chant)',
    shruti: 'C / Safed 1 (1 Katta)',
    recommendedInstrument: 'tanpura',
    hashtags: [
      '#OnlyDevotional9',
      '#Lingashtakam',
      '#KarpuraGauram',
      '#ShivaAarti',
      '#HarHarMahadev',
      '#OmNamahShivaya',
      '#SanatanaDharma',
      '#EveningMeditation',
      '#SanskritMantra',
      '#ShivaStotram',
    ],
  },
  'sukhkarta-dukhharta': {
    ragam: 'Raga Hamsadhwani (Carnatic: Hamsadhwani)',
    alternateRagams: ['Raga Bilawal / Shankarabharanam', 'Raga Bhupali'],
    talam: 'Keherwa Tal (8 beats) · Festive Aarti',
    bpm: 98,
    tempoLabel: 'Madhya–Drut (Auspicious & Uplifting)',
    shruti: 'D / Safed 2 (2 Katta)',
    recommendedInstrument: 'shehnai',
    hashtags: [
      '#OnlyDevotional9',
      '#SukhkartaDukhharta',
      '#GanpatiBappaMorya',
      '#GaneshAarti',
      '#Vighnaharta',
      '#SanatanaDharma',
      '#MarathiAarti',
      '#AuspiciousBeginnings',
      '#DevotionalReels',
      '#BhaktiSongs',
    ],
  },
  'shri-ramchandra-kripalu-bhajman': {
    ragam: 'Raga Yaman (Carnatic: Kalyani)',
    alternateRagams: ['Raga Khamaj', 'Raga Bhairavi'],
    talam: 'Dadra Tal (6 beats) · Adi Tala',
    bpm: 76,
    tempoLabel: 'Vilambit–Madhya (Serene & Reverent)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
    recommendedInstrument: 'sarod',
    hashtags: [
      '#OnlyDevotional9',
      '#ShriRamchandraKripalu',
      '#JaiShriRam',
      '#Tulsidas',
      '#RamBhajan',
      '#SanatanaDharma',
      '#RamNavami',
      '#ClassicalDevotional',
      '#SoulfulBhajan',
      '#BhaktiLyrics',
    ],
  },
  'shantakaram-vishnu-stuti': {
    ragam: 'Raga Kalyani / Bilahari',
    alternateRagams: ['Raga Mohanam', 'Raga Yaman'],
    talam: 'Adi Tala (8 beats) · Vilambit',
    bpm: 66,
    tempoLabel: 'Vilambit Laya (Oceanic Stillness)',
    shruti: 'C / Safed 1 (1 Katta)',
    recommendedInstrument: 'shankha',
    hashtags: [
      '#OnlyDevotional9',
      '#Shantakaram',
      '#OmNamoNarayanaya',
      '#LordVishnu',
      '#VishnuStotram',
      '#SanatanaDharma',
      '#VedicChants',
      '#Vaikuntha',
      '#MeditationMantra',
      '#BhaktiVibes',
    ],
  },
  'mahalakshmi-ashtakam': {
    ragam: 'Raga Abhogi / Kalyani',
    alternateRagams: ['Raga Hamsadhwani', 'Raga Bhupali'],
    talam: 'Adi Tala (8 beats) · Keherwa',
    bpm: 84,
    tempoLabel: 'Madhya Laya (Auspicious Evening Grace)',
    shruti: 'D / Safed 2 (2 Katta)',
    recommendedInstrument: 'manjira',
    hashtags: [
      '#OnlyDevotional9',
      '#MahalakshmiAshtakam',
      '#MaaLakshmi',
      '#FridayPrayer',
      '#LakshmiStotram',
      '#SanatanaDharma',
      '#AuspiciousChants',
      '#DiwaliAarti',
      '#DeviBhakti',
      '#SpiritualAbundance',
    ],
  },
  'saraswati-vandana-ya-kundendu': {
    ragam: 'Raga Saraswati (Carnatic: Saraswati)',
    alternateRagams: ['Raga Hamsadhwani', 'Raga Kalyani'],
    talam: 'Rupaka Tala (6 beats) · Dawn Chant',
    bpm: 72,
    tempoLabel: 'Vilambit–Madhya (Luminous & Serene)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
    recommendedInstrument: 'veena',
    hashtags: [
      '#OnlyDevotional9',
      '#SaraswatiVandana',
      '#YaKundendu',
      '#MaaSaraswati',
      '#VasantPanchami',
      '#SaraswatiVeena',
      '#SanatanaDharma',
      '#MorningPrayer',
      '#WisdomMantra',
      '#SanskritShloka',
    ],
  },
  'murugan-kanda-sashti-stotram': {
    ragam: 'Raga Shanmukhapriya (Carnatic: Shanmukhapriya)',
    alternateRagams: ['Raga Hamsadhwani', 'Raga Charukesi'],
    talam: 'Adi Tala (8 beats) · Temple Processional',
    bpm: 94,
    tempoLabel: 'Madhya–Drut (Victorious & Protective)',
    shruti: 'D / Safed 2 (2 Katta)',
    recommendedInstrument: 'nadaswaram',
    hashtags: [
      '#OnlyDevotional9',
      '#KandaSashtiKavacham',
      '#LordMurugan',
      '#VetriVel',
      '#OmSaravanaBhava',
      '#MuruganDevotional',
      '#TamilDevotional',
      '#Nadaswaram',
      '#SanatanaDharma',
      '#Thaipusam',
    ],
  },
  'harivarasanam-ayyappa': {
    ragam: 'Raga Madhyamavati (Hindustani: Megh / Brindavani Sarang)',
    alternateRagams: ['Raga Neelambari', 'Raga Mohanam'],
    talam: 'Adi Tala (8 beats) · Sandhya Lullaby',
    bpm: 74,
    tempoLabel: 'Vilambit–Madhya (Peaceful Sanctum Lullaby)',
    shruti: 'C / Safed 1 (1 Katta)',
    recommendedInstrument: 'esraj',
    hashtags: [
      '#OnlyDevotional9',
      '#Harivarasanam',
      '#SwamiyeSaranamAyyappa',
      '#Sabarimala',
      '#LordAyyappa',
      '#Madhyamavati',
      '#SanatanaDharma',
      '#DevotionalLullaby',
      '#SouthIndianBhakti',
      '#PeacefulChants',
    ],
  },
  'aditya-hridayam-surya': {
    ragam: 'Raga Bhairav / Mayamalavagowla',
    alternateRagams: ['Raga Bilahari', 'Raga Ahir Bhairav'],
    talam: 'Chautal / Adi Tala (8 beats)',
    bpm: 86,
    tempoLabel: 'Madhya Laya (Radiant Dawn Vitality)',
    shruti: 'D / Safed 2 (2 Katta)',
    recommendedInstrument: 'pakhawaj',
    hashtags: [
      '#OnlyDevotional9',
      '#AdityaHridayam',
      '#SuryaMantra',
      '#LordSurya',
      '#MorningStotram',
      '#SundayPrayer',
      '#Ramayana',
      '#SanatanaDharma',
      '#VedicStrength',
      '#SunriseMeditation',
    ],
  },
  'lakshmi-narasimha-karavalambam': {
    ragam: 'Raga Shankarabharanam / Yaman',
    alternateRagams: ['Raga Revati', 'Raga Bhairavi'],
    talam: 'Adi Tala (8 beats) · Devotional Recitation',
    bpm: 80,
    tempoLabel: 'Madhya Laya (Protective & Heartfelt)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
    recommendedInstrument: 'ghatam',
    hashtags: [
      '#OnlyDevotional9',
      '#LakshmiNarasimha',
      '#NarasimhaStotram',
      '#UgramViram',
      '#AdiShankaracharya',
      '#SanatanaDharma',
      '#ProtectiveMantra',
      '#BhaktiLyrics',
      '#VishnuAvatar',
      '#DevotionalChants',
    ],
  },
  'venkateswara-suprabhatam': {
    ragam: 'Raga Bhupalam (Hindustani: Bhupal Todi)',
    alternateRagams: ['Raga Bilahari', 'Raga Mohanam'],
    talam: 'Free Dawn Meter · Adi Tala',
    bpm: 70,
    tempoLabel: 'Vilambit Laya (Sacred Tirumala Dawn)',
    shruti: 'C / Safed 1 (1 Katta)',
    recommendedInstrument: 'nadaswaram',
    hashtags: [
      '#OnlyDevotional9',
      '#VenkateswaraSuprabhatam',
      '#OmNamoVenkatesaya',
      '#GovindaGovinda',
      '#Tirumala',
      '#TirupatiBalaji',
      '#MorningSuprabhatam',
      '#SanatanaDharma',
      '#VedicDawn',
      '#BhaktiVibes',
    ],
  },
};

const DEITY_DEFAULT_META: Record<
  Deity,
  {
    ragam: string;
    alternateRagams: string[];
    instrument: SoundPreset;
    deityTags: string[];
  }
> = {
  Shiva: {
    ragam: 'Raga Shivaranjani (Carnatic & Hindustani)',
    alternateRagams: ['Raga Bhairav', 'Raga Darbari Kanada'],
    instrument: 'tanpura',
    deityTags: ['#HarHarMahadev', '#OmNamahShivaya', '#ShivaBhakti', '#Mahadev'],
  },
  Krishna: {
    ragam: 'Raga Bhupali (Carnatic: Mohanam)',
    alternateRagams: ['Raga Yaman / Kalyani', 'Raga Pahadi'],
    instrument: 'bansuri',
    deityTags: ['#HareKrishna', '#KrishnaBhajan', '#RadheKrishna', '#Govinda'],
  },
  Rama: {
    ragam: 'Raga Yaman (Carnatic: Kalyani)',
    alternateRagams: ['Raga Khamaj', 'Raga Kafi / Kharaharapriya'],
    instrument: 'veena',
    deityTags: ['#JaiShriRam', '#RamBhajan', '#SitaRam', '#RamNaam'],
  },
  Devi: {
    ragam: 'Raga Durga (Carnatic: Shuddha Saveri)',
    alternateRagams: ['Raga Hamsadhwani', 'Raga Revati'],
    instrument: 'veena',
    deityTags: ['#JaiMataDi', '#MaaDurga', '#DeviBhakti', '#Shakti'],
  },
  Hanuman: {
    ragam: 'Raga Bhairavi (Carnatic: Sindhubhairavi)',
    alternateRagams: ['Raga Bilawal', 'Raga Kafi'],
    instrument: 'harmonium',
    deityTags: ['#JaiHanuman', '#Bajrangbali', '#HanumanBhakti', '#JaiShriRam'],
  },
  Ganesha: {
    ragam: 'Raga Hamsadhwani (Carnatic: Hamsadhwani)',
    alternateRagams: ['Raga Bhupali / Mohanam', 'Raga Bilawal'],
    instrument: 'shehnai',
    deityTags: ['#GanpatiBappaMorya', '#GaneshBhajan', '#Vighnaharta', '#ShriGanesha'],
  },
  Vishnu: {
    ragam: 'Raga Kalyani (Hindustani: Yaman)',
    alternateRagams: ['Raga Mohanam', 'Raga Bilahari'],
    instrument: 'shankha',
    deityTags: ['#OmNamoNarayanaya', '#LordVishnu', '#HariNarayana', '#Vaikuntha'],
  },
  Lakshmi: {
    ragam: 'Raga Abhogi / Kalyani',
    alternateRagams: ['Raga Hamsadhwani', 'Raga Bhupali'],
    instrument: 'manjira',
    deityTags: ['#MaaLakshmi', '#Mahalakshmi', '#JaiLakshmiMata', '#ShubhLabh'],
  },
  Saraswati: {
    ragam: 'Raga Saraswati (Carnatic: Saraswati)',
    alternateRagams: ['Raga Hamsadhwani', 'Raga Kalyani'],
    instrument: 'veena',
    deityTags: ['#MaaSaraswati', '#SaraswatiVandana', '#VeenaVani', '#Vidyadayini'],
  },
  Murugan: {
    ragam: 'Raga Shanmukhapriya',
    alternateRagams: ['Raga Hamsadhwani', 'Raga Charukesi'],
    instrument: 'nadaswaram',
    deityTags: ['#LordMurugan', '#VetriVel', '#OmSaravanaBhava', '#KandaSashti'],
  },
  Ayyappa: {
    ragam: 'Raga Madhyamavati',
    alternateRagams: ['Raga Neelambari', 'Raga Mohanam'],
    instrument: 'esraj',
    deityTags: ['#SwamiyeSaranamAyyappa', '#LordAyyappa', '#Sabarimala', '#Harivarasanam'],
  },
  Surya: {
    ragam: 'Raga Bhairav (Carnatic: Mayamalavagowla)',
    alternateRagams: ['Raga Bilahari', 'Raga Ahir Bhairav'],
    instrument: 'pakhawaj',
    deityTags: ['#LordSurya', '#AdityaHridayam', '#SuryaNamaskar', '#OmSuryayaNamah'],
  },
  Narasimha: {
    ragam: 'Raga Shankarabharanam',
    alternateRagams: ['Raga Revati', 'Raga Bhairavi'],
    instrument: 'ghatam',
    deityTags: ['#LakshmiNarasimha', '#UgramViram', '#LordNarasimha', '#PrahladaBhakti'],
  },
  Venkateswara: {
    ragam: 'Raga Bhupalam (Hindustani: Bhupal Todi)',
    alternateRagams: ['Raga Bilahari', 'Raga Mohanam'],
    instrument: 'nadaswaram',
    deityTags: ['#OmNamoVenkatesaya', '#GovindaGovinda', '#Tirumala', '#TirupatiBalaji'],
  },
  Dattatreya: {
    ragam: 'Raga Yaman (Carnatic: Kalyani)',
    alternateRagams: ['Raga Bhairavi', 'Raga Ahir Bhairav'],
    instrument: 'tanpura',
    deityTags: ['#DigambaraDigambara', '#ShriDattatreya', '#GuruCharitra', '#AvadhootaChintana'],
  },
  Kali: {
    ragam: 'Raga Bhairav (Carnatic: Mayamalavagowla)',
    alternateRagams: ['Raga Darbari Kanada', 'Raga Malkauns'],
    instrument: 'pakhawaj',
    deityTags: ['#JaiMaaKali', '#Mahakali', '#ShaktiSadhana', '#OmKreemKalikayaiNamah'],
  },
  Gayatri: {
    ragam: 'Raga Bhupali (Carnatic: Mohanam)',
    alternateRagams: ['Raga Ahir Bhairav', 'Raga Hamsadhwani'],
    instrument: 'veena',
    deityTags: ['#GayatriMantra', '#VedaMata', '#SaviturGayatri', '#VedicChanting'],
  },
  Annapurna: {
    ragam: 'Raga Kalyani (Hindustani: Yaman)',
    alternateRagams: ['Raga Anandabhairavi', 'Raga Bilahari'],
    instrument: 'bells',
    deityTags: ['#MaaAnnapurna', '#AnnapurnaStotram', '#KashiVishwanath', '#BhikshamDehi'],
  },
  Navagraha: {
    ragam: 'Raga Bilahari (Hindustani: Alhaiya Bilawal)',
    alternateRagams: ['Raga Mayamalavagowla', 'Raga Khamaj'],
    instrument: 'shankha',
    deityTags: ['#NavagrahaStotram', '#VedicAstrology', '#SuryaToKetu', '#GrahaShanti'],
  },
  Brahma: {
    ragam: 'Raga Bhupali (Carnatic: Mohanam)',
    alternateRagams: ['Raga Hamsadhwani', 'Raga Kalyani'],
    instrument: 'veena',
    deityTags: ['#LordBrahma', '#Prajapati', '#Chaturmukha', '#VedaPita'],
  },
  Parvati: {
    ragam: 'Raga Ananda Bhairavi (Carnatic Classic)',
    alternateRagams: ['Raga Kalyani', 'Raga Shuddha Saveri'],
    instrument: 'veena',
    deityTags: ['#MaaParvati', '#GauriShankar', '#UmaMaheshwara', '#Shailaputri'],
  },
  Radha: {
    ragam: 'Raga Yaman (Carnatic: Kalyani)',
    alternateRagams: ['Raga Pahadi', 'Raga Desh'],
    instrument: 'bansuri',
    deityTags: ['#RadheRadhe', '#ShriRadhaRani', '#Barsana', '#VrindavanBhakti'],
  },
  Sita: {
    ragam: 'Raga Kalyani (Hindustani: Yaman)',
    alternateRagams: ['Raga Kharaharapriya', 'Raga Mohanam'],
    instrument: 'veena',
    deityTags: ['#JaiSiyaRam', '#JanakiMata', '#SitaRam', '#Mithila'],
  },
  Shani: {
    ragam: 'Raga Darbari Kanada (Carnatic & Hindustani)',
    alternateRagams: ['Raga Shivaranjani', 'Raga Malkauns'],
    instrument: 'tanpura',
    deityTags: ['#JaiShaniDev', '#ShaniShingnapur', '#OmShamShanicharayaNamah', '#KarmaPhalaData'],
  },
  Dhanvantari: {
    ragam: 'Raga Charukesi (Carnatic & Hindustani)',
    alternateRagams: ['Raga Mohanam', 'Raga Amruthavarshini'],
    instrument: 'shankha',
    deityTags: ['#LordDhanvantari', '#Ayurveda', '#ArogyaMantra', '#AmritaKalasha'],
  },
  Hayagriva: {
    ragam: 'Raga Hamsadhwani (Carnatic & Hindustani)',
    alternateRagams: ['Raga Kalyani', 'Raga Bilahari'],
    instrument: 'veena',
    deityTags: ['#LakshmiHayagriva', '#JnanaAnandaMayam', '#VedaRakshaka', '#VidyaStotram'],
  },
  Varaha: {
    ragam: 'Raga Shankarabharanam (Hindustani: Bilawal)',
    alternateRagams: ['Raga Gambhira Nattai', 'Raga Kalyani'],
    instrument: 'shankha',
    deityTags: ['#BhuVaraha', '#TirumalaAdiVaraha', '#Dashavatara', '#OmNamoBhagavateVarahaya'],
  },
  Vamana: {
    ragam: 'Raga Bilahari (Hindustani: Alhaiya Bilawal)',
    alternateRagams: ['Raga Mohanam', 'Raga Kalyani'],
    instrument: 'shankha',
    deityTags: ['#LordVamana', '#Trivikrama', '#Dashavatara', '#OnamVamana'],
  },
  Parashurama: {
    ragam: 'Raga Bhairav (Carnatic: Mayamalavagowla)',
    alternateRagams: ['Raga Shankarabharanam', 'Raga Revati'],
    instrument: 'pakhawaj',
    deityTags: ['#LordParashurama', '#BhargavaRama', '#Chiranjeevi', '#Dashavatara'],
  },
  Jagannath: {
    ragam: 'Raga Desh (Hindustani & Odissi)',
    alternateRagams: ['Raga Yaman', 'Raga Bhairavi'],
    instrument: 'manjira',
    deityTags: ['#JaiJagannath', '#PuriRathYatra', '#Jagannathashtakam', '#Nilachala'],
  },
  Vitthala: {
    ragam: 'Raga Bhimpalasi (Carnatic: Abheri)',
    alternateRagams: ['Raga Bhairavi', 'Raga Pahadi'],
    instrument: 'harmonium',
    deityTags: ['#Vithoba', '#Panduranga', '#PandharpurWari', '#VitthalAbhang'],
  },
  Bhairava: {
    ragam: 'Raga Bhairav (Carnatic: Mayamalavagowla)',
    alternateRagams: ['Raga Malkauns', 'Raga Darbari Kanada'],
    instrument: 'pakhawaj',
    deityTags: ['#KaalBhairav', '#KashiKotwal', '#Kalabhairavashtakam', '#OmBhairavayaNamah'],
  },
  Lalita: {
    ragam: 'Raga Lalita (Carnatic: Lalitha)',
    alternateRagams: ['Raga Anandabhairavi', 'Raga Kalyani'],
    instrument: 'veena',
    deityTags: ['#LalitaTripurasundari', '#LalitaSahasranama', '#SriChakra', '#SriVidya'],
  },
  Meenakshi: {
    ragam: 'Raga Kalyani (Hindustani: Yaman)',
    alternateRagams: ['Raga Anandabhairavi', 'Raga Bhairavi'],
    instrument: 'nadaswaram',
    deityTags: ['#MaduraiMeenakshi', '#MeenakshiPancharatnam', '#Sundareswarar', '#DeviBhakti'],
  },
  Ganga: {
    ragam: 'Raga Pahadi (Carnatic: Mohanam Shade)',
    alternateRagams: ['Raga Desh', 'Raga Yaman'],
    instrument: 'bells',
    deityTags: ['#HarHarGange', '#MaaGanga', '#GangaAarti', '#GangaStotram'],
  },
  Universal: {
    ragam: 'Raga Khamaj (Carnatic: Harikambhoji)',
    alternateRagams: ['Raga Yaman / Kalyani', 'Raga Bhairavi'],
    instrument: 'santoor',
    deityTags: ['#BhaktiSangeet', '#UniversalPrayer', '#PeacefulBhajan', '#SoulfulDevotion'],
  },
};

const MOOD_TEMPO_DEFAULTS: Record<
  DevotionalMood,
  { talam: string; bpm: number; tempoLabel: string; shruti: string }
> = {
  'Soul-Touching': {
    talam: 'Dadra Tal (6 beats) · Rupaka Tala',
    bpm: 76,
    tempoLabel: 'Vilambit–Madhya (Heartfelt & Tender)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  'Morning Prarthana': {
    talam: 'Keherwa Tal (8 beats) · Adi Tala',
    bpm: 82,
    tempoLabel: 'Madhya Laya (Peaceful Dawn)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  'Evening Aarti': {
    talam: 'Bhajani Keherwa (8 beats) · Sandhya Aarti',
    bpm: 90,
    tempoLabel: 'Madhya Laya (Luminous Sandhya)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  'Deep Meditation': {
    talam: 'Rupak Tal (7 beats) · Vilambit Ektal',
    bpm: 66,
    tempoLabel: 'Vilambit Laya (Deep Stillness)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  'Devotional Joy': {
    talam: 'Keherwa Tal (8 beats) · Adi Tala',
    bpm: 102,
    tempoLabel: 'Madhya–Drut (Uplifting & Festive)',
    shruti: 'D# / Kali 2 (2.5 Katta)',
  },
  'Brahma Muhurta': {
    talam: 'Free Dawn Meter · Adi Tala (Vilambit)',
    bpm: 68,
    tempoLabel: 'Vilambit Suprabhatam (Pre-Dawn Awakening)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  'Sharanagati (Surrender)': {
    talam: 'Misra Chapu Tala (7 beats) · Dadra Tal',
    bpm: 72,
    tempoLabel: 'Vilambit–Madhya (Humble Surrender)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  'Viraha Bhakti (Longing)': {
    talam: 'Deepchandi Tal (14 beats) · Rupak Tal',
    bpm: 74,
    tempoLabel: 'Vilambit–Madhya (Tender Longing)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  'Vatsalya (Childlike)': {
    talam: 'Tisra Eka Tala (3 beats) · Dadra Tal (6 beats)',
    bpm: 80,
    tempoLabel: 'Madhya Laya (Playful & Affectionate)',
    shruti: 'F / Safed 4 (4 Katta)',
  },
  'Veera & Shakti': {
    talam: 'Khanda Chapu Tala (5 beats) · Chautal (12 beats)',
    bpm: 106,
    tempoLabel: 'Madhya–Drut (Heroic & Protective)',
    shruti: 'E / Safed 3 (3 Katta)',
  },
  'Festive Sankirtan': {
    talam: 'Bhajani Theka (8 beats) · Khemta / Garba Tal',
    bpm: 112,
    tempoLabel: 'Drut Laya (Ecstatic Temple Kirtan)',
    shruti: 'D# / Kali 2 (2.5 Katta)',
  },
  'Shanti & Healing': {
    talam: 'Ektaal (12 beats) · Free Shanti Meter',
    bpm: 62,
    tempoLabel: 'Ati-Vilambit (Soothing & Restorative)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  'Ekanta Seva (Lullaby)': {
    talam: 'Tisra Eka Tala (3 beats) · Adi Tala (Vilambit)',
    bpm: 64,
    tempoLabel: 'Vilambit Lali (Nocturnal Temple Lullaby)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  'Guru Vandana': {
    talam: 'Jhaptaal (10 beats) · Adi Tala (8 beats)',
    bpm: 78,
    tempoLabel: 'Madhya Laya (Reverent & Grateful)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  // The 9 Navarasas
  Shringara: {
    talam: 'Deepchandi Tal (14 beats) · Rupaka Tala',
    bpm: 80,
    tempoLabel: 'Madhya Laya (Graceful & Romantic)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Hasya: {
    talam: 'Dadra Tal (6 beats) · Tisra Eka Tala',
    bpm: 102,
    tempoLabel: 'Madhya–Drut (Playful & Buoyant)',
    shruti: 'E / Safed 3 (3 Katta)',
  },
  Karuna: {
    talam: 'Rupak Tal (7 beats) · Misra Chapu Tala',
    bpm: 68,
    tempoLabel: 'Vilambit (Poignant & Compassionate)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Raudra: {
    talam: 'Chautal (12 beats) · Khanda Chapu Tala',
    bpm: 116,
    tempoLabel: 'Drut Laya (Fiery & Intense)',
    shruti: 'D# / Kali 2 (2.5 Katta)',
  },
  Veera: {
    talam: 'Adi Tala (8 beats) · Sultal (10 beats)',
    bpm: 108,
    tempoLabel: 'Madhya–Drut (Heroic & Majestic)',
    shruti: 'E / Safed 3 (3 Katta)',
  },
  Bhayanaka: {
    talam: 'Jhaptaal (10 beats) · Misra Chapu Tala',
    bpm: 74,
    tempoLabel: 'Vilambit–Madhya (Tense & Dramatic)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Bibhatsa: {
    talam: 'Ektaal (12 beats) · Free Ascetic Meter',
    bpm: 64,
    tempoLabel: 'Vilambit (Austere & Detached)',
    shruti: 'B / Low 7 Katta',
  },
  Adbhuta: {
    talam: 'Adi Tala (8 beats) · Teentaal (16 beats)',
    bpm: 92,
    tempoLabel: 'Madhya Laya (Luminous & Expansive)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Shanta: {
    talam: 'Ektaal (12 beats) · Adi Tala (Vilambit)',
    bpm: 62,
    tempoLabel: 'Ati-Vilambit (Serene & Still)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  // The 5 Pancha Bhavas
  'Shanta Bhava': {
    talam: 'Ektaal (12 beats) · Free Contemplative Meter',
    bpm: 64,
    tempoLabel: 'Vilambit (Peaceful Contemplation)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  'Dasya Bhava': {
    talam: 'Bhajani Keherwa (8 beats) · Misra Chapu',
    bpm: 76,
    tempoLabel: 'Vilambit–Madhya (Humble Servitude)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  'Sakhya Bhava': {
    talam: 'Keherwa Tal (8 beats) · Dadra Tal (6 beats)',
    bpm: 92,
    tempoLabel: 'Madhya Laya (Friendly & Candid)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  'Vatsalya Bhava': {
    talam: 'Dadra Tal (6 beats) · Tisra Eka Tala',
    bpm: 82,
    tempoLabel: 'Madhya Laya (Tender & Affectionate)',
    shruti: 'F / Safed 4 (4 Katta)',
  },
  'Madhurya Bhava': {
    talam: 'Deepchandi Tal (14 beats) · Rupaka Tala',
    bpm: 76,
    tempoLabel: 'Vilambit–Madhya (Sweet Devotional Longing)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  // The 8 Ashtanayika Bhavas
  Vasakasajja: {
    talam: 'Dadra Tal (6 beats) · Adi Tala',
    bpm: 88,
    tempoLabel: 'Madhya Laya (Joyful Anticipation)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Virahotkanthita: {
    talam: 'Deepchandi Tal (14 beats) · Misra Chapu',
    bpm: 70,
    tempoLabel: 'Vilambit (Restless Separation)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Svadhinabhartruka: {
    talam: 'Teentaal (16 beats) · Adi Tala',
    bpm: 84,
    tempoLabel: 'Madhya Laya (Confident & Content)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Kalahantarita: {
    talam: 'Rupak Tal (7 beats) · Dadra Tal',
    bpm: 72,
    tempoLabel: 'Vilambit–Madhya (Wistful Remorse)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Khandita: {
    talam: 'Jhaptaal (10 beats) · Khanda Chapu',
    bpm: 94,
    tempoLabel: 'Madhya Laya (Poignant & Spirited)',
    shruti: 'D# / Kali 2 (2.5 Katta)',
  },
  Vipralabdha: {
    talam: 'Rupak Tal (7 beats) · Vilambit Ektaal',
    bpm: 66,
    tempoLabel: 'Vilambit (Aching Disappointment)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Proshitabhartruka: {
    talam: 'Misra Chapu Tala (7 beats) · Deepchandi',
    bpm: 68,
    tempoLabel: 'Vilambit (Quiet Sorrow in Absence)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Abhisarika: {
    talam: 'Keherwa Tal (8 beats) · Adi Tala',
    bpm: 98,
    tempoLabel: 'Madhya–Drut (Courageous Quest)',
    shruti: 'E / Safed 3 (3 Katta)',
  },
  // The 33 Vyabhichari Bhavas
  Nirveda: {
    talam: 'Ektaal (12 beats) · Free Alap Cadence',
    bpm: 62,
    tempoLabel: 'Ati-Vilambit (Detached & Inward)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Glani: {
    talam: 'Vilambit Rupak (7 beats)',
    bpm: 60,
    tempoLabel: 'Ati-Vilambit (Fragile & Subdued)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Shanka: {
    talam: 'Jhaptaal (10 beats) · Misra Chapu',
    bpm: 74,
    tempoLabel: 'Vilambit–Madhya (Delicate & Hesitant)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Asuya: {
    talam: 'Khanda Chapu (5 beats) · Dadra Tal',
    bpm: 90,
    tempoLabel: 'Madhya Laya (Restless & Pointed)',
    shruti: 'D# / Kali 2 (2.5 Katta)',
  },
  Mada: {
    talam: 'Bhajani Keherwa (8 beats) · Garba Tal',
    bpm: 108,
    tempoLabel: 'Madhya–Drut (Ecstatic & Swaying)',
    shruti: 'E / Safed 3 (3 Katta)',
  },
  Shrama: {
    talam: 'Vilambit Dadra (6 beats)',
    bpm: 64,
    tempoLabel: 'Vilambit (Weary & Measured)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Alasya: {
    talam: 'Deepchandi Tal (14 beats) · Vilambit',
    bpm: 62,
    tempoLabel: 'Ati-Vilambit (Languid & Unhurried)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Dainya: {
    talam: 'Misra Chapu (7 beats) · Rupak Tal',
    bpm: 68,
    tempoLabel: 'Vilambit (Humble & Imploring)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Chinta: {
    talam: 'Jhaptaal (10 beats) · Ektaal',
    bpm: 70,
    tempoLabel: 'Vilambit (Pensive & Reflective)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Moha: {
    talam: 'Deepchandi Tal (14 beats) · Free Alap',
    bpm: 68,
    tempoLabel: 'Vilambit (Spellbound & Trance-Like)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Smriti: {
    talam: 'Dadra Tal (6 beats) · Rupaka Tala',
    bpm: 74,
    tempoLabel: 'Vilambit–Madhya (Nostalgic & Tender)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Dhriti: {
    talam: 'Adi Tala (8 beats) · Teentaal (16 beats)',
    bpm: 76,
    tempoLabel: 'Madhya Laya (Steady & Composed)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Vreeda: {
    talam: 'Dadra Tal (6 beats) · Rupak Tal',
    bpm: 74,
    tempoLabel: 'Vilambit–Madhya (Modest & Graceful)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Chapalata: {
    talam: 'Tisra Eka Tala (3 beats) · Keherwa',
    bpm: 104,
    tempoLabel: 'Madhya–Drut (Playful & Mercurial)',
    shruti: 'E / Safed 3 (3 Katta)',
  },
  Harsha: {
    talam: 'Keherwa Tal (8 beats) · Adi Tala',
    bpm: 106,
    tempoLabel: 'Madhya–Drut (Radiant & Exhilarated)',
    shruti: 'E / Safed 3 (3 Katta)',
  },
  Avega: {
    talam: 'Khanda Chapu (5 beats) · Drut Ektaal',
    bpm: 112,
    tempoLabel: 'Drut Laya (Urgent & Stirring)',
    shruti: 'D# / Kali 2 (2.5 Katta)',
  },
  Jadata: {
    talam: 'Free Alap · Ati-Vilambit Ektaal',
    bpm: 56,
    tempoLabel: 'Ati-Vilambit (Suspended Stillness)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Garva: {
    talam: 'Chautal (12 beats) · Adi Tala',
    bpm: 92,
    tempoLabel: 'Madhya Laya (Stately & Dignified)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Vishada: {
    talam: 'Rupak Tal (7 beats) · Misra Chapu',
    bpm: 64,
    tempoLabel: 'Vilambit (Mournful & Soft)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Autsukya: {
    talam: 'Dadra Tal (6 beats) · Keherwa',
    bpm: 90,
    tempoLabel: 'Madhya Laya (Eager & Forward-Leaning)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Nidra: {
    talam: 'Tisra Eka Tala (3 beats) · Vilambit Adi',
    bpm: 58,
    tempoLabel: 'Ati-Vilambit (Drowsy & Cradling)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Apasmara: {
    talam: 'Misra Chapu (7 beats) · Free Rubato',
    bpm: 78,
    tempoLabel: 'Rubato (Overwhelmed & Sweeping)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Supta: {
    talam: 'Free Dreamlike Alap · Vilambit Ektaal',
    bpm: 60,
    tempoLabel: 'Ati-Vilambit (Luminous & Dreaming)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Vibodha: {
    talam: 'Adi Tala (8 beats) · Dawn Cadence',
    bpm: 86,
    tempoLabel: 'Madhya Laya (Clarifying & Awakening)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Amarsha: {
    talam: 'Khanda Chapu (5 beats) · Sultal',
    bpm: 106,
    tempoLabel: 'Madhya–Drut (Spirited & Impassioned)',
    shruti: 'D# / Kali 2 (2.5 Katta)',
  },
  Avahittha: {
    talam: 'Rupak Tal (7 beats) · Subtle Madhya',
    bpm: 76,
    tempoLabel: 'Madhya Laya (Veiled & Nuanced)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Ugrata: {
    talam: 'Chautal (12 beats) · Drut Adi Tala',
    bpm: 118,
    tempoLabel: 'Drut Laya (Fierce & Commanding)',
    shruti: 'E / Safed 3 (3 Katta)',
  },
  Mati: {
    talam: 'Teentaal (16 beats) · Adi Tala',
    bpm: 82,
    tempoLabel: 'Madhya Laya (Lucid & Measured)',
    shruti: 'D / Safed 2 (2 Katta)',
  },
  Vyadhi: {
    talam: 'Vilambit Misra Chapu (7 beats)',
    bpm: 62,
    tempoLabel: 'Vilambit (Aching & Prayerful)',
    shruti: 'C# / Kali 1 (1.5 Katta)',
  },
  Unmada: {
    talam: 'Drut Keherwa (8 beats) · Khemta Tal',
    bpm: 120,
    tempoLabel: 'Drut Laya (Ecstatic Mystic Frenzy)',
    shruti: 'E / Safed 3 (3 Katta)',
  },
  Marana: {
    talam: 'Ati-Vilambit Ektaal · Free Dissolution',
    bpm: 56,
    tempoLabel: 'Ati-Vilambit (Ultimate Surrender)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
  Trasa: {
    talam: 'Khanda Chapu (5 beats) · Jhaptaal',
    bpm: 100,
    tempoLabel: 'Madhya–Drut (Startled & Trembling)',
    shruti: 'D# / Kali 2 (2.5 Katta)',
  },
  Vitarka: {
    talam: 'Jhaptaal (10 beats) · Rupak Tal',
    bpm: 78,
    tempoLabel: 'Madhya Laya (Inquiring & Deliberative)',
    shruti: 'C / Safed 1 (1 Katta)',
  },
};

interface RagaProfileEntry extends RagaInfo {
  matchers: string[];
}

const RAGA_PROFILES: RagaProfileEntry[] = [
  {
    matchers: ['bhupalam', 'bhoopalam', 'bhupal todi'],
    name: 'Raga Bhupalam (Bhupal Todi)',
    rasa: 'Shanta & Bhakti (Sacred Awakening)',
    rasaDescription:
      'Tender, luminous, and gently awakening—traditionally sung in Suprabhatam hymns to welcome the first light of dawn with quiet reverence.',
    timeOfDay: 'Pre-Dawn (4:00 AM – 6:00 AM)',
    prahar: 'Brahma Muhurta · Dawn Sandhi',
    swaraLabel: 'S R1 G2 P D1 Ṡ',
    arohanaSemitones: [0, 1, 3, 7, 8, 12],
    avarohanaSemitones: [12, 8, 7, 3, 1, 0],
  },
  {
    matchers: ['bibhas', 'bowli', 'bauli', 'revagupti'],
    name: 'Raga Bibhas (Revagupti / Bowli)',
    rasa: 'Shanta & Bhakti (Pre-Dawn Serenity)',
    rasaDescription:
      'Radiant and meditative pre-dawn pentatonic melody with shuddha Gandhara—cherished in temple Suprabhatam and early-morning prarthana.',
    timeOfDay: 'Pre-Dawn (4:30 AM – 6:30 AM)',
    prahar: 'Brahma Muhurta · Dawn',
    swaraLabel: 'S R1 G3 P D1 Ṡ',
    arohanaSemitones: [0, 1, 4, 7, 8, 12],
    avarohanaSemitones: [12, 8, 7, 4, 1, 0],
  },
  {
    matchers: ['bhupali', 'bhoopali', 'mohanam'],
    name: 'Raga Bhupali (Mohanam)',
    rasa: 'Shanta & Bhakti (Pure Devotional Bliss)',
    rasaDescription:
      'A serene five-note pentatonic raga radiating clarity, sweetness, and effortless peace—beloved for Krishna bhajans and uplifting prayers.',
    timeOfDay: 'Early Evening (6:00 PM – 9:00 PM)',
    prahar: '1st Prahar of Night',
    swaraLabel: 'S R2 G3 P D2 Ṡ',
    arohanaSemitones: [0, 2, 4, 7, 9, 12],
    avarohanaSemitones: [12, 9, 7, 4, 2, 0],
  },
  {
    matchers: ['yaman', 'kalyani'],
    name: 'Raga Yaman (Kalyani)',
    rasa: 'Bhakti & Shringara (Luminous Grace)',
    rasaDescription:
      'Regal, expansive, and deeply heart-opening, invoking serene surrender, warmth, and auspiciousness as twilight settles.',
    timeOfDay: 'Evening & Dusk (6:00 PM – 9:00 PM)',
    prahar: '1st Prahar of Night',
    swaraLabel: 'S R2 G3 M2 P D2 N3 Ṡ',
    arohanaSemitones: [0, 2, 4, 6, 7, 9, 11, 12],
    avarohanaSemitones: [12, 11, 9, 7, 6, 4, 2, 0],
  },
  {
    matchers: ['shivaranjani'],
    name: 'Raga Shivaranjani',
    rasa: 'Karuna & Bhakti (Poignant Yearning)',
    rasaDescription:
      'Soul-stirring and contemplative, blending tender longing with ascetic depth suited for heartfelt Shiva stotras and intimate prayer.',
    timeOfDay: 'Late Evening & Night (9:00 PM – 12:00 AM)',
    prahar: '2nd Prahar of Night',
    swaraLabel: 'S R2 G2 P D2 Ṡ',
    arohanaSemitones: [0, 2, 3, 7, 9, 12],
    avarohanaSemitones: [12, 9, 7, 3, 2, 0],
  },
  {
    matchers: ['anandabhairavi', 'ananda bhairavi'],
    name: 'Raga Ananda Bhairavi',
    rasa: 'Bhakti & Shanta (Soothing Blessing)',
    rasaDescription:
      'Gentle, auspicious, and comforting, traditionally associated with Devi worship, healing calm, and maternal grace.',
    timeOfDay: 'Any Time (Sarvakalika)',
    prahar: 'Sarvakalika · Temple Grace',
    swaraLabel: 'S G2 R2 G2 M1 P D2 P Ṡ',
    arohanaSemitones: [0, 3, 2, 3, 5, 7, 9, 12],
    avarohanaSemitones: [12, 10, 9, 7, 5, 3, 2, 0],
  },
  {
    matchers: ['sindhubhairavi', 'bhairavi'],
    name: 'Raga Bhairavi (Sindhubhairavi)',
    rasa: 'Karuna & Bhakti (Eternal Surrender)',
    rasaDescription:
      'Known as the queen of ragas, rich with compassion and complete emotional surrender—traditionally offered at the close of a concert or prayer.',
    timeOfDay: 'Morning (6:00 AM – 9:00 AM) or Any Time',
    prahar: 'Sarvakalika · Morning & Finale',
    swaraLabel: 'S R1 G2 M1 P D1 N2 Ṡ',
    arohanaSemitones: [0, 1, 3, 5, 7, 8, 10, 12],
    avarohanaSemitones: [12, 10, 8, 7, 5, 3, 1, 0],
  },
  {
    matchers: ['revati', 'bairagi'],
    name: 'Raga Revati (Bairagi Bhairav)',
    rasa: 'Shanta & Vairagya (Sacred Stillness)',
    rasaDescription:
      'Austere, meditative, and deeply centered, evoking detached serenity and focused spiritual strength for Shiva and Devi chants.',
    timeOfDay: 'Early Morning (5:00 AM – 8:00 AM)',
    prahar: 'Dawn · 1st Prahar of Day',
    swaraLabel: 'S R1 M1 P N2 Ṡ',
    arohanaSemitones: [0, 1, 5, 7, 10, 12],
    avarohanaSemitones: [12, 10, 7, 5, 1, 0],
  },
  {
    matchers: ['khamaj', 'harikambhoji'],
    name: 'Raga Khamaj (Harikambhoji)',
    rasa: 'Bhakti & Madhurya (Warm Devotion)',
    rasaDescription:
      'Graceful, lyrical, and gently flowing—ideal for tender Vaishnava bhajans, saint poetry, and compassionate reflection.',
    timeOfDay: 'Late Evening (9:00 PM – 12:00 AM)',
    prahar: '2nd Prahar of Night',
    swaraLabel: 'S G3 M1 P D2 N3 Ṡ / Ṡ N2 D2 P M1 G3 R2 S',
    arohanaSemitones: [0, 4, 5, 7, 9, 11, 12],
    avarohanaSemitones: [12, 10, 9, 7, 5, 4, 2, 0],
  },
  {
    matchers: ['pahadi'],
    name: 'Raga Pahadi',
    rasa: 'Shanta & Vatsalya (Pastoral Serenity)',
    rasaDescription:
      'Breezy, sweet, and folk-rooted, carrying the open calm of Vrindavan groves and Himalayan dawn breezes.',
    timeOfDay: 'Evening & Twilight (6:00 PM – 9:00 PM)',
    prahar: 'Sandhya · Any Peaceful Hour',
    swaraLabel: 'S R2 G3 P D2 Ṡ',
    arohanaSemitones: [0, 2, 4, 7, 9, 12],
    avarohanaSemitones: [12, 11, 9, 7, 5, 4, 2, 0],
  },
  {
    matchers: ['bilahari'],
    name: 'Raga Bilahari (Alhaiya Bilawal)',
    rasa: 'Veera & Adbhuta (Radiant Sunrise)',
    rasaDescription:
      'Bright, joyful, and auspiciously energizing, celebrated for greeting the rising sun with clarity and optimism.',
    timeOfDay: 'Morning (6:00 AM – 9:00 AM)',
    prahar: '1st Prahar of Day',
    swaraLabel: 'S R2 G3 P D2 Ṡ / Ṡ N3 D2 P M1 G3 R2 S',
    arohanaSemitones: [0, 2, 4, 7, 9, 12],
    avarohanaSemitones: [12, 11, 9, 7, 5, 4, 2, 0],
  },
  {
    matchers: ['bilawal', 'shankarabharanam'],
    name: 'Raga Bilawal (Shankarabharanam)',
    rasa: 'Shanta & Veera (Majestic Clarity)',
    rasaDescription:
      'Grand, balanced, and unmistakably auspicious—providing a steady, uplifting foundation for congregational aartis and hymns of praise.',
    timeOfDay: 'Morning (6:00 AM – 9:00 AM)',
    prahar: '1st Prahar of Day',
    swaraLabel: 'S R2 G3 M1 P D2 N3 Ṡ',
    arohanaSemitones: [0, 2, 4, 5, 7, 9, 11, 12],
    avarohanaSemitones: [12, 11, 9, 7, 5, 4, 2, 0],
  },
  {
    matchers: ['hamsadhwani'],
    name: 'Raga Hamsadhwani',
    rasa: 'Bhakti & Utsaha (Auspicious Invocation)',
    rasaDescription:
      'Sparkling, crisp, and joyful—the classic opening raga for invoking Lord Ganesha and blessing any sacred gathering.',
    timeOfDay: 'Evening (6:00 PM – 9:00 PM) or Opening Invocation',
    prahar: '1st Prahar of Night · Auspicious Start',
    swaraLabel: 'S R2 G3 P N3 Ṡ',
    arohanaSemitones: [0, 2, 4, 7, 11, 12],
    avarohanaSemitones: [12, 11, 7, 4, 2, 0],
  },
  {
    matchers: ['abhogi'],
    name: 'Raga Abhogi',
    rasa: 'Bhakti & Shanta (Focused Reverence)',
    rasaDescription:
      'Intimate, poised, and deeply devotional, encouraging steady inward concentration and grateful prayer.',
    timeOfDay: 'Evening (6:00 PM – 9:00 PM)',
    prahar: '1st Prahar of Night',
    swaraLabel: 'S R2 G2 M1 D2 Ṡ',
    arohanaSemitones: [0, 2, 3, 5, 9, 12],
    avarohanaSemitones: [12, 9, 5, 3, 2, 0],
  },
  {
    matchers: ['saraswati'],
    name: 'Raga Saraswati',
    rasa: 'Shanta & Adbhuta (Luminous Wisdom)',
    rasaDescription:
      'Crystalline, graceful, and contemplative, inspiring clarity of intellect, creative flow, and serene reverence for sacred learning.',
    timeOfDay: 'Morning or Evening Study (Any Time)',
    prahar: 'Sarvakalika · Dawn & Dusk',
    swaraLabel: 'S R2 M2 P D2 Ṡ / Ṡ N2 D2 P M2 R2 S',
    arohanaSemitones: [0, 2, 6, 7, 9, 12],
    avarohanaSemitones: [12, 10, 9, 7, 6, 2, 0],
  },
  {
    matchers: ['shanmukhapriya'],
    name: 'Raga Shanmukhapriya',
    rasa: 'Bhakti & Veera (Sacred Intensity)',
    rasaDescription:
      'Deeply expressive and dramatic, uniting ardent devotion with protective courage—cherished for Murugan and Devi stotras.',
    timeOfDay: 'Evening & Night (6:00 PM – 11:00 PM)',
    prahar: 'Evening Recital',
    swaraLabel: 'S R2 G2 M2 P D1 N2 Ṡ',
    arohanaSemitones: [0, 2, 3, 6, 7, 8, 10, 12],
    avarohanaSemitones: [12, 10, 8, 7, 6, 3, 2, 0],
  },
  {
    matchers: ['madhyamavati', 'brindavani sarang', 'sarang'],
    name: 'Raga Madhyamavati',
    rasa: 'Shanta & Mangala (Auspicious Peace)',
    rasaDescription:
      'Soothing, balanced, and deeply restorative—traditionally sung as a benediction (Mangalam) or nocturnal temple lullaby.',
    timeOfDay: 'Midday (12:00 PM – 3:00 PM) or Closing Benediction',
    prahar: 'Sarvakalika · Mangalam',
    swaraLabel: 'S R2 M1 P N2 Ṡ',
    arohanaSemitones: [0, 2, 5, 7, 10, 12],
    avarohanaSemitones: [12, 10, 7, 5, 2, 0],
  },
  {
    matchers: ['ahir bhairav', 'chakravakam'],
    name: 'Raga Ahir Bhairav (Chakravakam)',
    rasa: 'Karuna & Shanta (Tender Dawn Compassion)',
    rasaDescription:
      'Warm, bittersweet, and soothingly meditative, bridging night into morning with gentle emotional depth.',
    timeOfDay: 'Early Morning (6:00 AM – 9:00 AM)',
    prahar: 'Dawn · 1st Prahar of Day',
    swaraLabel: 'S R1 G3 M1 P D2 N2 Ṡ',
    arohanaSemitones: [0, 1, 4, 5, 7, 9, 10, 12],
    avarohanaSemitones: [12, 10, 9, 7, 5, 4, 1, 0],
  },
  {
    matchers: ['bhairav', 'mayamalavagowla'],
    name: 'Raga Bhairav (Mayamalavagowla)',
    rasa: 'Shanta & Gambhira (Solemn Temple Dawn)',
    rasaDescription:
      'Ancient, majestic, and deeply spiritual—awakening a sense of awe, inner stillness, and steady vitality at sunrise.',
    timeOfDay: 'Dawn & Early Morning (5:00 AM – 8:00 AM)',
    prahar: 'Sandhiprakash · Sunrise',
    swaraLabel: 'S R1 G3 M1 P D1 N3 Ṡ',
    arohanaSemitones: [0, 1, 4, 5, 7, 8, 11, 12],
    avarohanaSemitones: [12, 11, 8, 7, 5, 4, 1, 0],
  },
  {
    matchers: ['durga', 'shuddha saveri'],
    name: 'Raga Durga (Shuddha Saveri)',
    rasa: 'Veera & Bhakti (Sacred Courage)',
    rasaDescription:
      'Clear, resolute, and luminous—evoking protective Shakti, noble strength, and fearless serenity.',
    timeOfDay: 'Late Evening (9:00 PM – 12:00 AM)',
    prahar: '2nd Prahar of Night',
    swaraLabel: 'S R2 M1 P D2 Ṡ',
    arohanaSemitones: [0, 2, 5, 7, 9, 12],
    avarohanaSemitones: [12, 9, 7, 5, 2, 0],
  },
  {
    matchers: ['desh'],
    name: 'Raga Desh',
    rasa: 'Shringara & Bhakti (Festive Joy)',
    rasaDescription:
      'Uplifting, playful, and celebratory, brimming with warm monsoon freshness and joyful congregational devotion.',
    timeOfDay: 'Evening & Night (9:00 PM – 12:00 AM)',
    prahar: '2nd Prahar of Night',
    swaraLabel: 'S R2 M1 P N3 Ṡ / Ṡ N2 D2 P M1 G3 R2 S',
    arohanaSemitones: [0, 2, 5, 7, 11, 12],
    avarohanaSemitones: [12, 10, 9, 7, 5, 4, 2, 0],
  },
  {
    matchers: ['darbari'],
    name: 'Raga Darbari Kanada',
    rasa: 'Gambhira & Shanta (Midnight Majesty)',
    rasaDescription:
      'Weighty, solemn, and profoundly contemplative, unfolding with slow oscillations suited for deep midnight dhyana.',
    timeOfDay: 'Late Night (11:00 PM – 2:00 AM)',
    prahar: '3rd Prahar of Night',
    swaraLabel: 'S R2 G2 M1 P D1 N2 Ṡ',
    arohanaSemitones: [0, 2, 3, 5, 7, 8, 10, 12],
    avarohanaSemitones: [12, 8, 10, 7, 5, 3, 2, 0],
  },
  {
    matchers: ['malkauns', 'hindolam'],
    name: 'Raga Malkauns (Hindolam)',
    rasa: 'Shanta & Gambhira (Cosmic Stillness)',
    rasaDescription:
      'Hypnotic, resonant, and deeply meditative, drawing the mind inward into serene nocturnal contemplation.',
    timeOfDay: 'Midnight (12:00 AM – 3:00 AM)',
    prahar: '3rd Prahar of Night',
    swaraLabel: 'S G2 M1 D1 N2 Ṡ',
    arohanaSemitones: [0, 3, 5, 8, 10, 12],
    avarohanaSemitones: [12, 10, 8, 5, 3, 0],
  },
  {
    matchers: ['kapi', 'pilu'],
    name: 'Raga Kapi (Pilu)',
    rasa: 'Karuna & Madhurya (Sweet Devotional Longing)',
    rasaDescription:
      'Richly ornamental and emotionally tender, capturing the heartfelt intimacy of Krishna and Sant Mirabai bhajans.',
    timeOfDay: 'Late Afternoon or Evening (Any Time)',
    prahar: 'Sarvakalika · Evening Bhakti',
    swaraLabel: 'S R2 M1 P N3 Ṡ / Ṡ N2 D2 P M1 G2 R2 S',
    arohanaSemitones: [0, 2, 5, 7, 11, 12],
    avarohanaSemitones: [12, 10, 9, 7, 5, 3, 2, 0],
  },
  {
    matchers: ['neelambari'],
    name: 'Raga Neelambari',
    rasa: 'Shanta & Vatsalya (Peaceful Slumber)',
    rasaDescription:
      'Hushed, cradling, and tender—famed across South Indian temples as the sacred lullaby raga for Ekanta Seva.',
    timeOfDay: 'Night & Bedtime (9:00 PM – 12:00 AM)',
    prahar: 'Ekanta Seva · Night',
    swaraLabel: 'S R2 G3 M1 P D2 P N3 Ṡ / Ṡ N3 P M1 G3 R2 G3 S',
    arohanaSemitones: [0, 2, 4, 5, 7, 9, 7, 11, 12],
    avarohanaSemitones: [12, 11, 7, 5, 4, 2, 4, 0],
  },
  {
    matchers: ['kafi', 'kharaharapriya'],
    name: 'Raga Kharaharapriya (Kafi)',
    rasa: 'Bhakti & Karuna (Profound Devotion)',
    rasaDescription:
      'Deeply expressive and versatile, balancing soulful reflection with warm devotional lyricism across Saint Tyagaraja kritis.',
    timeOfDay: 'Late Night or Any Time',
    prahar: 'Sarvakalika · Classic Bhakti',
    swaraLabel: 'S R2 G2 M1 P D2 N2 Ṡ',
    arohanaSemitones: [0, 2, 3, 5, 7, 9, 10, 12],
    avarohanaSemitones: [12, 10, 9, 7, 5, 3, 2, 0],
  },
  {
    matchers: ['charukesi'],
    name: 'Raga Charukesi',
    rasa: 'Karuna & Bhakti (Heartfelt Compassion)',
    rasaDescription:
      'Uniting bright aspiration in the lower notes with poignant pathos above, deeply moving for prayers of grace and mercy.',
    timeOfDay: 'Late Morning or Evening (Any Time)',
    prahar: 'Sarvakalika',
    swaraLabel: 'S R2 G3 M1 P D1 N2 Ṡ',
    arohanaSemitones: [0, 2, 4, 5, 7, 8, 10, 12],
    avarohanaSemitones: [12, 10, 8, 7, 5, 4, 2, 0],
  },
  {
    matchers: ['kiravani'],
    name: 'Raga Kiravani',
    rasa: 'Karuna & Bhakti (Intimate Depth)',
    rasaDescription:
      'Hauntingly melodic and sincere, ideal for quiet, tearful devotion and contemplative instrumental interludes.',
    timeOfDay: 'Night (9:00 PM – 12:00 AM)',
    prahar: '2nd Prahar of Night',
    swaraLabel: 'S R2 G2 M1 P D1 N3 Ṡ',
    arohanaSemitones: [0, 2, 3, 5, 7, 8, 11, 12],
    avarohanaSemitones: [12, 11, 8, 7, 5, 3, 2, 0],
  },
  {
    matchers: ['bhimpalasi', 'abheri'],
    name: 'Raga Bhimpalasi (Abheri)',
    rasa: 'Bhakti & Karuna (Soulful Devotion)',
    rasaDescription:
      'Richly lyrical and tender, celebrated across both Carnatic kritis and Marathi Vitthala abhangs for heartfelt afternoon devotion.',
    timeOfDay: 'Late Afternoon (3:00 PM – 6:00 PM)',
    prahar: '4th Prahar of Day',
    swaraLabel: 'S G2 M1 P N2 Ṡ / Ṡ N2 D2 P M1 G2 R2 S',
    arohanaSemitones: [0, 3, 5, 7, 10, 12],
    avarohanaSemitones: [12, 10, 9, 7, 5, 3, 2, 0],
  },
];

const MOOD_FALLBACK_RAGA_INFO: Record<
  DevotionalMood,
  { rasa: string; rasaDescription: string; timeOfDay: string; prahar: string }
> = {
  'Soul-Touching': {
    rasa: 'Bhakti & Karuna (Heartfelt Devotion)',
    rasaDescription:
      'Tender and emotionally expressive melodic movement crafted for quiet surrender and sincere inward prayer.',
    timeOfDay: 'Evening & Twilight (6:00 PM – 9:00 PM)',
    prahar: 'Sandhya · Evening Bhakti',
  },
  'Morning Prarthana': {
    rasa: 'Shanta & Bhakti (Serene Awakening)',
    rasaDescription:
      'Clear, gentle tones that welcome the morning light with gratitude, clarity, and peaceful focus.',
    timeOfDay: 'Morning (6:00 AM – 9:00 AM)',
    prahar: '1st Prahar of Day',
  },
  'Evening Aarti': {
    rasa: 'Bhakti & Mangala (Luminous Sandhya)',
    rasaDescription:
      'Warm, auspicious phrasing suited for lighting the evening lamp and gathering in devotional harmony.',
    timeOfDay: 'Dusk & Evening (6:00 PM – 8:30 PM)',
    prahar: 'Sandhya Aarti · 1st Prahar of Night',
  },
  'Deep Meditation': {
    rasa: 'Shanta & Gambhira (Contemplative Stillness)',
    rasaDescription:
      'Unhurried, resonant intervals that calm the breath and anchor awareness in deep meditative stillness.',
    timeOfDay: 'Pre-Dawn or Late Night',
    prahar: 'Brahma Muhurta · Night Dhyana',
  },
  'Devotional Joy': {
    rasa: 'Utsaha & Bhakti (Uplifting Celebration)',
    rasaDescription:
      'Bright, buoyant melodic turns that inspire joyful singing, gratitude, and festive devotional spirit.',
    timeOfDay: 'Morning or Evening Gathering',
    prahar: 'Sarvakalika · Festive',
  },
  'Brahma Muhurta': {
    rasa: 'Shanta & Bhakti (Sacred Awakening)',
    rasaDescription:
      'Hushed, luminous tones traditionally chanted in the tranquil hours before sunrise.',
    timeOfDay: 'Pre-Dawn (4:00 AM – 6:00 AM)',
    prahar: 'Brahma Muhurta',
  },
  'Sharanagati (Surrender)': {
    rasa: 'Karuna & Bhakti (Humble Surrender)',
    rasaDescription:
      'Soft, imploring melodic contours expressing complete trust, humility, and devotion at the Divine feet.',
    timeOfDay: 'Evening or Quiet Reflection (Any Time)',
    prahar: 'Sarvakalika',
  },
  'Viraha Bhakti (Longing)': {
    rasa: 'Vipralambha & Bhakti (Sweet Longing)',
    rasaDescription:
      'Poignant, yearning phrases expressing the soul’s tender longing for closeness with the Beloved.',
    timeOfDay: 'Late Evening (8:00 PM – 11:00 PM)',
    prahar: '2nd Prahar of Night',
  },
  'Vatsalya (Childlike)': {
    rasa: 'Vatsalya & Madhurya (Tender Affection)',
    rasaDescription:
      'Playful, affectionate phrasing filled with warmth, innocence, and loving wonder.',
    timeOfDay: 'Morning or Afternoon',
    prahar: 'Daytime Bhakti',
  },
  'Veera & Shakti': {
    rasa: 'Veera & Adbhuta (Sacred Strength)',
    rasaDescription:
      'Bold, resonant melodic movement invoking divine protection, courage, and unshakeable resolve.',
    timeOfDay: 'Sunrise or Evening Recital',
    prahar: 'Morning / Sandhya',
  },
  'Festive Sankirtan': {
    rasa: 'Utsaha & Bhakti (Ecstatic Kirtan)',
    rasaDescription:
      'Vibrant, rhythmic call-and-response melody built for joyful congregational chanting and celebration.',
    timeOfDay: 'Evening Utsav or Any Festive Hour',
    prahar: 'Sarvakalika · Utsav',
  },
  'Shanti & Healing': {
    rasa: 'Shanta Rasa (Restorative Peace)',
    rasaDescription:
      'Gentle, balanced resonance that eases restlessness and nurtures emotional and spiritual calm.',
    timeOfDay: 'Any Quiet Hour (Sarvakalika)',
    prahar: 'Sarvakalika · Healing',
  },
  'Ekanta Seva (Lullaby)': {
    rasa: 'Shanta & Vatsalya (Nocturnal Lullaby)',
    rasaDescription:
      'Slow, cradling phrases sung softly at night to offer peaceful rest and sacred closure to the day.',
    timeOfDay: 'Night (9:00 PM – 11:30 PM)',
    prahar: 'Ekanta Seva · Night',
  },
  'Guru Vandana': {
    rasa: 'Bhakti & Shanta (Reverent Gratitude)',
    rasaDescription:
      'Dignified, poised phrasing honoring the timeless grace and wisdom of the spiritual teacher.',
    timeOfDay: 'Morning (6:00 AM – 9:00 AM) or Dusk',
    prahar: 'Dawn · Sandhya',
  },
  // The 9 Navarasas
  Shringara: {
    rasa: 'Shringara & Bhakti (Radiant Love & Beauty)',
    rasaDescription:
      'Graceful, ornamental phrasing steeped in warmth, beauty, and tender spiritual romance.',
    timeOfDay: 'Evening & Twilight (6:00 PM – 10:00 PM)',
    prahar: '1st–2nd Prahar of Night',
  },
  Hasya: {
    rasa: 'Hasya & Utsaha (Playful Joy)',
    rasaDescription:
      'Sprightly, sunlit melodic leaps evoking humor, innocence, and lighthearted Leela charm.',
    timeOfDay: 'Morning or Afternoon Gathering',
    prahar: 'Daytime · Sarvakalika',
  },
  Karuna: {
    rasa: 'Karuna Rasa (Deep Compassion & Pathos)',
    rasaDescription:
      'Slow, tender inflections that open the heart to empathy, gentle grief, and healing mercy.',
    timeOfDay: 'Late Evening or Quiet Reflection',
    prahar: 'Sandhya · Night',
  },
  Raudra: {
    rasa: 'Raudra & Veera (Cosmic Fury & Intensity)',
    rasaDescription:
      'Bold, resonant accents channeling righteous power, Tandava fire, and transformative Shakti.',
    timeOfDay: 'Sunset or Sacred Recital',
    prahar: 'Sandhya · Shakti Hour',
  },
  Veera: {
    rasa: 'Veera Rasa (Heroic Courage & Noble Pride)',
    rasaDescription:
      'Crisp, majestic phrases radiating fearlessness, spiritual dignity, and protective strength.',
    timeOfDay: 'Sunrise or Morning (6:00 AM – 10:00 AM)',
    prahar: '1st Prahar of Day',
  },
  Bhayanaka: {
    rasa: 'Bhayanaka & Gambhira (Awe-Struck Refuge)',
    rasaDescription:
      'Dramatic, shadowed intervals invoking existential awe and the soul’s urgent cry for shelter.',
    timeOfDay: 'Late Night (10:00 PM – 1:00 AM)',
    prahar: 'Night · Dramatic Recital',
  },
  Bibhatsa: {
    rasa: 'Bibhatsa & Vairagya (Ascetic Detachment)',
    rasaDescription:
      'Sparse, unsentimental intervals turning awareness away from worldly illusion toward truth.',
    timeOfDay: 'Pre-Dawn or Midnight Contemplation',
    prahar: 'Brahma Muhurta · Vairagya',
  },
  Adbhuta: {
    rasa: 'Adbhuta & Bhakti (Cosmic Wonder & Awe)',
    rasaDescription:
      'Expansive, shimmering phrasing celebrating the boundless marvel of divine creation.',
    timeOfDay: 'Dawn or Starlit Evening',
    prahar: 'Sarvakalika · Wonder',
  },
  Shanta: {
    rasa: 'Shanta Rasa (Pure Peace & Serenity)',
    rasaDescription:
      'Unhurried, balanced intervals resting in luminous stillness, clarity, and deep equipoise.',
    timeOfDay: 'Pre-Dawn, Dawn, or Quiet Night',
    prahar: 'Brahma Muhurta · Sarvakalika',
  },
  // The 5 Pancha Bhavas
  'Shanta Bhava': {
    rasa: 'Shanta & Bhakti (Peaceful Contemplation)',
    rasaDescription:
      'Tranquil, unhurried phrasing anchored in quiet meditation and serene awareness of the Divine.',
    timeOfDay: 'Brahma Muhurta or Evening Meditation',
    prahar: 'Dawn · Quiet Night',
  },
  'Dasya Bhava': {
    rasa: 'Dasya & Bhakti (Humble Servitude)',
    rasaDescription:
      'Earnest, grounded phrasing embodying loyal service, humility, and wholehearted surrender.',
    timeOfDay: 'Morning Seva or Evening Prayer',
    prahar: 'Sarvakalika · Seva',
  },
  'Sakhya Bhava': {
    rasa: 'Sakhya & Utsaha (Friendly Intimacy)',
    rasaDescription:
      'Warm, conversational melodies brimming with playful candor, trust, and affectionate kinship.',
    timeOfDay: 'Morning or Afternoon Satsang',
    prahar: 'Daytime Bhakti',
  },
  'Vatsalya Bhava': {
    rasa: 'Vatsalya & Madhurya (Tender Parental Affection)',
    rasaDescription:
      'Cradling, joyful phrases expressing nurturing love and childlike delight before the Divine.',
    timeOfDay: 'Morning or Evening Lali Hour',
    prahar: 'Sarvakalika · Vatsalya',
  },
  'Madhurya Bhava': {
    rasa: 'Madhurya & Shringara (Deep Romantic Devotion)',
    rasaDescription:
      'Soulful, lyrical glides conveying intimate spiritual longing and sweet personal union.',
    timeOfDay: 'Evening & Night (7:00 PM – 11:00 PM)',
    prahar: '1st–2nd Prahar of Night',
  },
  // The 8 Ashtanayika Bhavas
  Vasakasajja: {
    rasa: 'Shringara & Utsaha (Joyful Anticipation)',
    rasaDescription:
      'Radiant, expectant phrasing glowing with graceful readiness to welcome the Beloved.',
    timeOfDay: 'Early Evening (6:00 PM – 9:00 PM)',
    prahar: '1st Prahar of Night',
  },
  Virahotkanthita: {
    rasa: 'Karuna & Vipralambha (Restless Separation)',
    rasaDescription:
      'Longing, stretched meends expressing tender restlessness during separation from the Beloved.',
    timeOfDay: 'Night (8:00 PM – 11:30 PM)',
    prahar: '2nd Prahar of Night',
  },
  Svadhinabhartruka: {
    rasa: 'Shringara & Shanta (Confident Contentment)',
    rasaDescription:
      'Assured, luminous melodic symmetry radiating peaceful joy and fulfilled devotion.',
    timeOfDay: 'Evening (6:00 PM – 9:30 PM)',
    prahar: '1st Prahar of Night',
  },
  Kalahantarita: {
    rasa: 'Karuna & Shringara (Remorse & Reconciliation)',
    rasaDescription:
      'Softly sighing contours expressing heartfelt regret and longing to mend a tender rift.',
    timeOfDay: 'Late Evening (9:00 PM – 11:30 PM)',
    prahar: '2nd Prahar of Night',
  },
  Khandita: {
    rasa: 'Raudra & Karuna (Wounded Indignation)',
    rasaDescription:
      'Crisp, expressive phrasing balancing wounded hurt with spirited reproach in devotion.',
    timeOfDay: 'Dawn or Late Evening',
    prahar: 'Sandhya · Night',
  },
  Vipralabdha: {
    rasa: 'Karuna & Vipralambha (Heartfelt Disappointment)',
    rasaDescription:
      'Poignant, descending phrases reflecting quiet heartbreak after long unanswered waiting.',
    timeOfDay: 'Late Night (9:30 PM – 12:30 AM)',
    prahar: '2nd–3rd Prahar of Night',
  },
  Proshitabhartruka: {
    rasa: 'Karuna & Shanta (Quiet Sorrow in Absence)',
    rasaDescription:
      'Dignified, lingering intervals holding faithful remembrance while the Beloved is afar.',
    timeOfDay: 'Twilight or Quiet Night',
    prahar: 'Sandhya · Night',
  },
  Abhisarika: {
    rasa: 'Veera & Shringara (Courageous Quest)',
    rasaDescription:
      'Resolute, forward-moving melodies embodying fearless devotion braving the night for union.',
    timeOfDay: 'Night (9:00 PM – 12:00 AM)',
    prahar: '2nd Prahar of Night',
  },
  // The 33 Vyabhichari Bhavas
  Nirveda: {
    rasa: 'Shanta & Vairagya (Detachment & Humility)',
    rasaDescription:
      'Quiet, inward-turning phrasing reflecting renunciation, humility, and serene release.',
    timeOfDay: 'Pre-Dawn or Late Night',
    prahar: 'Brahma Muhurta · Night',
  },
  Glani: {
    rasa: 'Karuna & Shanta (Gentle Weariness)',
    rasaDescription:
      'Hushed, slow breaths carrying frail exhaustion and quiet longing for restorative grace.',
    timeOfDay: 'Late Night or Quiet Rest',
    prahar: 'Night · Restorative',
  },
  Shanka: {
    rasa: 'Gambhira & Karuna (Delicate Apprehension)',
    rasaDescription:
      'Subtle, suspended ornaments capturing hesitant doubt and watchful anticipation.',
    timeOfDay: 'Twilight (6:00 PM – 8:00 PM)',
    prahar: 'Sandhya',
  },
  Asuya: {
    rasa: 'Raudra & Shringara (Restless Comparison)',
    rasaDescription:
      'Sharp, darting inflections conveying stung pride or playful jealousy in devotional drama.',
    timeOfDay: 'Evening Recital',
    prahar: '1st–2nd Prahar of Night',
  },
  Mada: {
    rasa: 'Utsaha & Bhakti (Spiritual Ecstasy)',
    rasaDescription:
      'Swaying, overflowing melodic momentum steeped in divine intoxication and blissful rapture.',
    timeOfDay: 'Festive Evening or Satsang',
    prahar: 'Sarvakalika · Utsav',
  },
  Shrama: {
    rasa: 'Karuna & Shanta (Weary Surrender)',
    rasaDescription:
      'Measured, unhurried phrases easing fatigue after long devotional striving.',
    timeOfDay: 'Evening or Night',
    prahar: 'Sandhya · Night',
  },
  Alasya: {
    rasa: 'Shanta & Madhurya (Dreamy Languor)',
    rasaDescription:
      'Soft, unhurried glides floating in warm, unguarded stillness.',
    timeOfDay: 'Afternoon or Late Night',
    prahar: 'Quiet Hour',
  },
  Dainya: {
    rasa: 'Karuna & Bhakti (Tearful Humility)',
    rasaDescription:
      'Tender, imploring cadences voicing utter helplessness and refuge in divine compassion.',
    timeOfDay: 'Any Quiet Hour (Sarvakalika)',
    prahar: 'Sarvakalika · Sharanagati',
  },
  Chinta: {
    rasa: 'Karuna & Gambhira (Anxious Reflection)',
    rasaDescription:
      'Pensive, circling intervals mirroring deep contemplation and wistful concern.',
    timeOfDay: 'Late Evening (8:00 PM – 11:00 PM)',
    prahar: '2nd Prahar of Night',
  },
  Moha: {
    rasa: 'Gambhira & Madhurya (Spellbound Absorption)',
    rasaDescription:
      'Hypnotic, meandering phrases evoking trance-like bewilderment and deep fascination.',
    timeOfDay: 'Night (9:00 PM – 12:00 AM)',
    prahar: '2nd–3rd Prahar of Night',
  },
  Smriti: {
    rasa: 'Karuna & Bhakti (Fond Remembrance)',
    rasaDescription:
      'Warm, echoing motifs recalling cherished blessings and sacred memories.',
    timeOfDay: 'Twilight or Evening',
    prahar: 'Sandhya',
  },
  Dhriti: {
    rasa: 'Shanta & Bhakti (Steady Contentment)',
    rasaDescription:
      'Balanced, firmly centered phrasing expressing calm fortitude and spiritual poise.',
    timeOfDay: 'Morning or Any Hour',
    prahar: 'Sarvakalika',
  },
  Vreeda: {
    rasa: 'Shringara & Shanta (Graceful Modesty)',
    rasaDescription:
      'Delicate, understated turns expressing bashful grace and tender reverence.',
    timeOfDay: 'Evening (6:00 PM – 9:00 PM)',
    prahar: '1st Prahar of Night',
  },
  Chapalata: {
    rasa: 'Hasya & Utsaha (Playful Restlessness)',
    rasaDescription:
      'Nimble, sparkling rhythmic shifts brimming with lighthearted energy and charm.',
    timeOfDay: 'Morning or Festive Evening',
    prahar: 'Sarvakalika',
  },
  Harsha: {
    rasa: 'Utsaha & Bhakti (Sudden Radiant Joy)',
    rasaDescription:
      'Bright, ascending melodic bursts capturing spontaneous delight and spiritual thrill.',
    timeOfDay: 'Morning or Celebratory Gathering',
    prahar: 'Sarvakalika · Festive',
  },
  Avega: {
    rasa: 'Veera & Utsaha (Heightened Excitement)',
    rasaDescription:
      'Urgent, pulsing phrases conveying breathless agitation or surging devotional fervor.',
    timeOfDay: 'Evening Recital',
    prahar: 'Sandhya · Dramatic',
  },
  Jadata: {
    rasa: 'Gambhira & Shanta (Stunned Stillness)',
    rasaDescription:
      'Long, suspended notes holding the breath in speechless awe and motionless wonder.',
    timeOfDay: 'Midnight or Quiet Meditation',
    prahar: '3rd Prahar of Night',
  },
  Garva: {
    rasa: 'Veera & Bhakti (Noble Pride)',
    rasaDescription:
      'Expansive, stately phrases expressing upright dignity and spiritual confidence.',
    timeOfDay: 'Morning (7:00 AM – 11:00 AM)',
    prahar: '1st–2nd Prahar of Day',
  },
  Vishada: {
    rasa: 'Karuna Rasa (Dejection & Solace)',
    rasaDescription:
      'Low, tender melodic descents giving voice to sorrow while gently inviting comfort.',
    timeOfDay: 'Late Evening or Night',
    prahar: 'Night · Reflective',
  },
  Autsukya: {
    rasa: 'Shringara & Bhakti (Eager Longing)',
    rasaDescription:
      'Lifted, yearning turns pulsing with impatient anticipation for divine darshan.',
    timeOfDay: 'Evening (6:00 PM – 9:00 PM)',
    prahar: '1st Prahar of Night',
  },
  Nidra: {
    rasa: 'Shanta & Vatsalya (Peaceful Drowsiness)',
    rasaDescription:
      'Slow, cradling phrases soothing the senses into restful nocturnal peace.',
    timeOfDay: 'Night & Bedtime (9:30 PM – 12:00 AM)',
    prahar: 'Ekanta Seva · Night',
  },
  Apasmara: {
    rasa: 'Gambhira & Karuna (Overwhelmed Trance)',
    rasaDescription:
      'Sweeping, dramatic shifts portraying overwhelming emotion and surrender of self-control.',
    timeOfDay: 'Late Night Recital',
    prahar: '2nd–3rd Prahar of Night',
  },
  Supta: {
    rasa: 'Shanta & Gambhira (Luminous Dreaming)',
    rasaDescription:
      'Soft, floating intervals drifting serenely between contemplative prayer and dream.',
    timeOfDay: 'Late Night (10:00 PM – 2:00 AM)',
    prahar: '3rd Prahar of Night',
  },
  Vibodha: {
    rasa: 'Adbhuta & Shanta (Spiritual Awakening)',
    rasaDescription:
      'Clear, rising intervals ushering in sudden realization, dawn light, and clarity.',
    timeOfDay: 'Pre-Dawn & Sunrise (5:00 AM – 8:00 AM)',
    prahar: 'Brahma Muhurta · Dawn',
  },
  Amarsha: {
    rasa: 'Raudra & Veera (Spirited Indignation)',
    rasaDescription:
      'Incisive, forceful phrasing voicing righteous impatience and impassioned resolve.',
    timeOfDay: 'Evening or Dramatic Recital',
    prahar: 'Sandhya',
  },
  Avahittha: {
    rasa: 'Shringara & Gambhira (Veiled Restraint)',
    rasaDescription:
      'Poised, subtle phrasing hinting at deep emotion beneath a calm, composed surface.',
    timeOfDay: 'Evening (7:00 PM – 10:00 PM)',
    prahar: '1st–2nd Prahar of Night',
  },
  Ugrata: {
    rasa: 'Raudra & Veera (Fierce Intensity)',
    rasaDescription:
      'Commanding, thunderous cadences embodying fierce Shakti and unyielding power.',
    timeOfDay: 'Twilight or Shakti Recital',
    prahar: 'Sandhya · Veera',
  },
  Mati: {
    rasa: 'Shanta & Adbhuta (Lucid Conviction)',
    rasaDescription:
      'Crisp, well-proportioned phrasing reflecting philosophical clarity and calm certainty.',
    timeOfDay: 'Morning Study (6:00 AM – 10:00 AM)',
    prahar: '1st Prahar of Day',
  },
  Vyadhi: {
    rasa: 'Karuna & Shanta (Healing Supplication)',
    rasaDescription:
      'Gentle, aching phrases lifting vulnerability and pain into prayerful healing.',
    timeOfDay: 'Any Quiet Hour (Sarvakalika)',
    prahar: 'Sarvakalika · Healing',
  },
  Unmada: {
    rasa: 'Utsaha & Veera (Ecstatic Mystic Frenzy)',
    rasaDescription:
      'Exuberant, soaring vocal runs overflowing with unrestrained devotional ecstasy.',
    timeOfDay: 'Festive Night or Kirtan Gathering',
    prahar: 'Sarvakalika · Ecstatic',
  },
  Marana: {
    rasa: 'Shanta & Gambhira (Ultimate Surrender)',
    rasaDescription:
      'Profoundly solemn, dissolving cadences symbolizing final release and union with the Eternal.',
    timeOfDay: 'Midnight or Quiet Contemplation',
    prahar: '3rd Prahar of Night',
  },
  Trasa: {
    rasa: 'Bhayanaka & Veera (Startled Shelter)',
    rasaDescription:
      'Quivering, dramatic accents moving swiftly from sudden alarm into protective refuge.',
    timeOfDay: 'Evening or Dramatic Recital',
    prahar: 'Night · Dramatic',
  },
  Vitarka: {
    rasa: 'Gambhira & Shanta (Philosophical Inquiry)',
    rasaDescription:
      'Measured, inquisitive phrasing inviting contemplation, dialogue, and Vedantic reflection.',
    timeOfDay: 'Morning or Evening Satsang',
    prahar: 'Sarvakalika · Jnana',
  },
};

export function getRagaInfo(ragamName: string, fallbackMood?: DevotionalMood): RagaInfo {
  const normalized = (ragamName || '').toLowerCase();
  const matched = RAGA_PROFILES.find((entry) =>
    entry.matchers.some((m) => normalized.includes(m))
  );
  if (matched) {
    return {
      name: ragamName.trim() || matched.name,
      rasa: matched.rasa,
      rasaDescription: matched.rasaDescription,
      timeOfDay: matched.timeOfDay,
      prahar: matched.prahar,
      swaraLabel: matched.swaraLabel,
      arohanaSemitones: matched.arohanaSemitones,
      avarohanaSemitones: matched.avarohanaSemitones,
    };
  }

  const fb =
    (fallbackMood && MOOD_FALLBACK_RAGA_INFO[fallbackMood]) ||
    MOOD_FALLBACK_RAGA_INFO['Soul-Touching'];
  return {
    name: ragamName.trim() || 'Classical Devotional Raga',
    rasa: fb.rasa,
    rasaDescription: fb.rasaDescription,
    timeOfDay: fb.timeOfDay,
    prahar: fb.prahar,
    swaraLabel: 'S R2 G3 P D2 Ṡ',
    arohanaSemitones: [0, 2, 4, 7, 9, 12],
    avarohanaSemitones: [12, 9, 7, 4, 2, 0],
  };
}

function slugToHashtag(title: string): string {
  const words = title
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3);
  if (words.length === 0) return '#DevotionalSong';
  const camel = words
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
  return `#${camel}`;
}

export function getClassicalMusicMeta(bhajan: Bhajan): ClassicalMusicMeta {
  const curated = CURATED_MUSIC_META[bhajan.id];
  if (curated) {
    return {
      ...curated,
      ragaInfo: curated.ragaInfo ?? getRagaInfo(curated.ragam, bhajan.mood),
    };
  }

  const deityInfo = DEITY_DEFAULT_META[bhajan.deity] ?? DEITY_DEFAULT_META.Universal;
  const moodInfo = MOOD_TEMPO_DEFAULTS[bhajan.mood] ?? MOOD_TEMPO_DEFAULTS['Soul-Touching'];
  const titleTag = slugToHashtag(bhajan.title);

  const uniqueTags = Array.from(
    new Set([
      '#OnlyDevotional9',
      titleTag,
      ...deityInfo.deityTags,
      '#SanatanaDharma',
      '#BhajanLyrics',
      '#DevotionalReels',
      '#IndianClassicalMusic',
    ])
  ).slice(0, 10);

  return {
    ragam: deityInfo.ragam,
    alternateRagams: deityInfo.alternateRagams,
    talam: moodInfo.talam,
    bpm: moodInfo.bpm,
    tempoLabel: moodInfo.tempoLabel,
    shruti: moodInfo.shruti,
    recommendedInstrument: deityInfo.instrument,
    hashtags: uniqueTags,
    ragaInfo: getRagaInfo(deityInfo.ragam, bhajan.mood),
  };
}

/**
 * Navarasa-grounded visual atmosphere profiles mapping each Raga's rasa (mood)
 * to a curated light/dark sacred color palette, movement speed multiplier,
 * audio-reactive expansion amplitude, and smoothing curve.
 */
export const RASA_VISUAL_PROFILES: Record<RasaCategory, RasaVisualProfile> = {
  shanta: {
    id: 'shanta',
    label: 'Shanta Rasa · Warm Stillness',
    speedMultiplier: 0.56,
    amplitudeMultiplier: 0.78,
    energySmoothing: 0.08,
    backdropOpacityLight: 0.21,
    backdropOpacityDark: 0.27,
    light: {
      accent: '#C46A28', // warm sandalwood amber
      accentSoft: 'rgba(196, 106, 40, 0.14)',
      secondary: '#D98E32', // honeyed saffron-ochre
      gold: '#E7B03C', // soft ghee-lamp gold
      glow: 'rgba(231, 176, 60, 0.24)',
    },
    dark: {
      accent: '#E89B54', // warm sandalwood glow
      accentSoft: 'rgba(232, 155, 84, 0.18)',
      secondary: '#F1B667', // mellow golden saffron
      gold: '#FCD34D', // serene lamp gold
      glow: 'rgba(251, 191, 36, 0.24)',
    },
  },
  gambhira: {
    id: 'gambhira',
    label: 'Gambhira Rasa · Deep Contemplation',
    speedMultiplier: 0.48,
    amplitudeMultiplier: 0.74,
    energySmoothing: 0.06,
    backdropOpacityLight: 0.2,
    backdropOpacityDark: 0.28,
    light: {
      accent: '#3B4D8A', // solemn midnight temple indigo
      accentSoft: 'rgba(59, 77, 138, 0.14)',
      secondary: '#6B5B95', // muted dusk violet
      gold: '#C9963A', // antique burnished brass
      glow: 'rgba(99, 102, 241, 0.18)',
    },
    dark: {
      accent: '#818CF8', // luminous midnight indigo
      accentSoft: 'rgba(129, 140, 248, 0.18)',
      secondary: '#A5B4FC', // soft astral periwinkle
      gold: '#EAB308', // temple brass gold
      glow: 'rgba(129, 140, 248, 0.22)',
    },
  },
  karuna: {
    id: 'karuna',
    label: 'Karuna Rasa · Tender Compassion',
    speedMultiplier: 0.68,
    amplitudeMultiplier: 0.86,
    energySmoothing: 0.1,
    backdropOpacityLight: 0.21,
    backdropOpacityDark: 0.27,
    light: {
      accent: '#9F3A56', // twilight lotus rose
      accentSoft: 'rgba(159, 58, 86, 0.13)',
      secondary: '#BC6673', // warm dusk copper-rose
      gold: '#D59A52', // soft antique gold
      glow: 'rgba(190, 75, 108, 0.18)',
    },
    dark: {
      accent: '#E27D98', // glowing lotus rose
      accentSoft: 'rgba(226, 125, 152, 0.18)',
      secondary: '#F0A6B8', // soft blush-petal
      gold: '#F3C16B', // warm lantern gold
      glow: 'rgba(244, 114, 152, 0.2)',
    },
  },
  bhakti: {
    id: 'bhakti',
    label: 'Bhakti Rasa · Luminous Devotion',
    speedMultiplier: 0.9,
    amplitudeMultiplier: 0.96,
    energySmoothing: 0.14,
    backdropOpacityLight: 0.22,
    backdropOpacityDark: 0.28,
    light: {
      accent: '#C44512', // sacred vermilion-saffron
      accentSoft: 'rgba(196, 69, 18, 0.14)',
      secondary: '#D97706', // marigold amber
      gold: '#F59E0B', // radiant temple gold
      glow: 'rgba(234, 88, 12, 0.2)',
    },
    dark: {
      accent: '#EA7A47', // luminous saffron ember
      accentSoft: 'rgba(234, 122, 71, 0.18)',
      secondary: '#F59E0B', // glowing marigold
      gold: '#FCD34D', // bright temple gold
      glow: 'rgba(249, 115, 22, 0.22)',
    },
  },
  utsaha: {
    id: 'utsaha',
    label: 'Utsaha Rasa · Festive Auspiciousness',
    speedMultiplier: 1.24,
    amplitudeMultiplier: 1.12,
    energySmoothing: 0.2,
    backdropOpacityLight: 0.24,
    backdropOpacityDark: 0.3,
    light: {
      accent: '#D95D14', // vibrant festive saffron
      accentSoft: 'rgba(217, 93, 20, 0.15)',
      secondary: '#0F766E', // auspicious peacock-emerald
      gold: '#EAB308', // turmeric gold
      glow: 'rgba(234, 179, 8, 0.24)',
    },
    dark: {
      accent: '#FB923C', // radiant festive coral-saffron
      accentSoft: 'rgba(251, 146, 60, 0.2)',
      secondary: '#2DD4BF', // luminous peacock-teal
      gold: '#FDE047', // celebratory gold
      glow: 'rgba(250, 204, 21, 0.24)',
    },
  },
  veera: {
    id: 'veera',
    label: 'Veera Rasa · Radiant Sacred Energy',
    speedMultiplier: 1.38,
    amplitudeMultiplier: 1.18,
    energySmoothing: 0.24,
    backdropOpacityLight: 0.25,
    backdropOpacityDark: 0.31,
    light: {
      accent: '#B91C1C', // kumkum crimson
      accentSoft: 'rgba(185, 28, 28, 0.15)',
      secondary: '#DC4C18', // blazing agni-vermilion
      gold: '#F59E0B', // solar burnished gold
      glow: 'rgba(220, 38, 38, 0.2)',
    },
    dark: {
      accent: '#F87171', // glowing shakti crimson
      accentSoft: 'rgba(248, 113, 113, 0.2)',
      secondary: '#FB923C', // dynamic fire saffron
      gold: '#FBBF24', // radiant solar gold
      glow: 'rgba(239, 68, 68, 0.24)',
    },
  },
};

/**
 * Resolve a Raga's rasa description string (e.g. "Shanta & Bhakti (Sacred Awakening)")
 * into a calibrated RasaVisualProfile adjusting color palette and movement speed.
 */
export function getRasaVisualProfile(rasa?: string | null): RasaVisualProfile | null {
  const raw = (rasa || '').trim().toLowerCase();
  if (!raw) return null;

  // Inspect primary rasa token (before '&' or '(') as well as full compound descriptor
  const primary = raw.split(/[&(]/)[0].trim();

  if (primary.includes('gambhira') || primary.includes('bhayanaka') || primary.includes('bibhatsa')) {
    return RASA_VISUAL_PROFILES.gambhira;
  }

  if (primary.includes('shanta')) {
    if (raw.includes('veera')) {
      return {
        ...RASA_VISUAL_PROFILES.shanta,
        speedMultiplier: 0.78,
        amplitudeMultiplier: 0.9,
      };
    }
    if (raw.includes('gambhira') || raw.includes('vairagya')) {
      return {
        ...RASA_VISUAL_PROFILES.shanta,
        speedMultiplier: 0.5,
        amplitudeMultiplier: 0.74,
      };
    }
    return RASA_VISUAL_PROFILES.shanta;
  }

  if (primary.includes('veera') || primary.includes('shakti') || primary.includes('raudra')) {
    return RASA_VISUAL_PROFILES.veera;
  }

  if (
    primary.includes('utsaha') ||
    primary.includes('shringara') ||
    primary.includes('hasya') ||
    primary.includes('sakhya') ||
    primary.includes('adbhuta')
  ) {
    return RASA_VISUAL_PROFILES.utsaha;
  }

  if (primary.includes('karuna') || primary.includes('vipralambha') || primary.includes('madhurya')) {
    return RASA_VISUAL_PROFILES.karuna;
  }

  if (primary.includes('dasya') || primary.includes('vatsalya')) {
    return RASA_VISUAL_PROFILES.bhakti;
  }

  // Compound Bhakti rasas: tilt palette & speed toward the secondary mood where appropriate
  if (raw.includes('veera') || raw.includes('shakti') || raw.includes('raudra') || raw.includes('intensity')) {
    return {
      ...RASA_VISUAL_PROFILES.veera,
      speedMultiplier: 1.3,
    };
  }
  if (raw.includes('utsaha') || raw.includes('festive') || raw.includes('kirtan') || raw.includes('hasya')) {
    return RASA_VISUAL_PROFILES.utsaha;
  }
  if (raw.includes('shanta') || raw.includes('stillness') || raw.includes('peace')) {
    return {
      ...RASA_VISUAL_PROFILES.shanta,
      speedMultiplier: 0.64,
      amplitudeMultiplier: 0.84,
    };
  }
  if (raw.includes('karuna') || raw.includes('longing') || raw.includes('surrender')) {
    return {
      ...RASA_VISUAL_PROFILES.karuna,
      speedMultiplier: 0.72,
    };
  }
  if (raw.includes('gambhira') || raw.includes('bhayanaka') || raw.includes('vairagya')) {
    return RASA_VISUAL_PROFILES.gambhira;
  }

  return RASA_VISUAL_PROFILES.bhakti;
}

const INSTRUMENT_RAGA_FALLBACKS: Partial<Record<SoundPreset, string>> = {
  om: 'Raga Bhupali (Mohanam)',
  'om-namah-shivaya': 'Raga Bhairav (Mayamalavagowla)',
  'maha-mrityunjaya': 'Raga Malkauns (Hindolam)',
  'om-namo-venkatesaya': 'Raga Bhupalam (Bhupal Todi)',
  'gayatri-mantra': 'Raga Bhupali (Mohanam)',
  'swamiye-sharanam-ayyappa': 'Raga Madhyamavati',
  'sri-ram-jaya-ram': 'Raga Yaman (Kalyani)',
  'sri-krishna-govind': 'Raga Pahadi',
  'om-gam-ganapataye': 'Raga Hamsadhwani',
  'om-namo-narayanaya': 'Raga Yaman (Kalyani)',
  'om-namo-vasudevaya': 'Raga Khamaj (Harikambhoji)',
  'sri-anjaneyam': 'Raga Bhairavi (Sindhubhairavi)',
  'om-narasimhaya': 'Raga Bilawal (Shankarabharanam)',
  'lakshmi-mantram': 'Raga Abhogi',
  'durga-mantra': 'Raga Durga (Shuddha Saveri)',
  'om-saravana-bhava': 'Raga Shanmukhapriya',
  'saraswati-mantra': 'Raga Kiravani',
  'surya-mantra': 'Raga Bhupalam (Bhupal Todi)',
  'shani-mantra': 'Raga Darbari Kanada',
  tanpura: 'Raga Bhupali (Mohanam)',
  'shruti-box': 'Raga Madhyamavati',
  surbahar: 'Raga Darbari Kanada',
  'rudra-veena': 'Raga Malkauns (Hindolam)',
  bansuri: 'Raga Yaman (Kalyani)',
  venu: 'Raga Malkauns (Hindolam)',
  shehnai: 'Raga Bhairav (Mayamalavagowla)',
  nadaswaram: 'Raga Shanmukhapriya',
  sundari: 'Raga Bilahari',
  harmonium: 'Raga Khamaj (Harikambhoji)',
  veena: 'Raga Kiravani',
  chitraveena: 'Raga Kalyani',
  sitar: 'Raga Yaman (Kalyani)',
  santoor: 'Raga Pahadi',
  swarmandal: 'Raga Hamsadhwani',
  violin: 'Raga Kharaharapriya (Kafi)',
  sarod: 'Raga Ahir Bhairav',
  esraj: 'Raga Bhairavi (Sindhubhairavi)',
  mandolin: 'Raga Hamsadhwani',
  bells: 'Raga Bilawal (Shankarabharanam)',
  shankha: 'Raga Bhupalam (Bhupal Todi)',
  damaru: 'Raga Durga (Shuddha Saveri)',
  pakhawaj: 'Raga Bhairav (Mayamalavagowla)',
  mridangam: 'Raga Shanmukhapriya',
  thavil: 'Raga Bilahari',
  tabla: 'Raga Desh',
  dholak: 'Raga Desh',
  khol: 'Raga Hamsadhwani',
  ghatam: 'Raga Bilawal (Shankarabharanam)',
  kanjira: 'Raga Hamsadhwani',
  morsing: 'Raga Durga (Shuddha Saveri)',
  manjira: 'Raga Hamsadhwani',
};

/**
 * Resolve a default classical RagaInfo for the currently playing instrument preset
 * when no specific bhajan is open in the reader.
 */
export function getRagaInfoForInstrument(preset: SoundPreset): RagaInfo | null {
  if (preset === 'off') return null;
  const ragam = INSTRUMENT_RAGA_FALLBACKS[preset];
  if (!ragam) return null;
  return getRagaInfo(ragam);
}
