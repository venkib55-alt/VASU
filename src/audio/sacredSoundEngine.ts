import {
  MANTRA_CHANT_PRESETS,
  type ExternalAudioAsset,
  type InstrumentPreset,
  type SoundPreset,
} from '../types';
import {
  computeBufferLoudnessGain,
  synthesizeSacredInstrumentBuffer,
} from './classicalAcousticSynth';

const DEFAULT_MANIFEST_URL = '/audio/manifest.json';
const CUSTOM_ASSETS_STORAGE_KEY = 'onlydevotional9_external_audio_assets_v1';

const INSTRUMENT_IDS: InstrumentPreset[] = [
  'om',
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
  'tanpura',
  'shruti-box',
  'bells',
  'shankha',
  'damaru',
  'bansuri',
  'venu',
  'shehnai',
  'nadaswaram',
  'harmonium',
  'sundari',
  'sitar',
  'veena',
  'rudra-veena',
  'chitraveena',
  'surbahar',
  'santoor',
  'swarmandal',
  'violin',
  'sarod',
  'esraj',
  'mandolin',
  'tabla',
  'mridangam',
  'pakhawaj',
  'dholak',
  'khol',
  'thavil',
  'ghatam',
  'kanjira',
  'morsing',
  'manjira',
];

interface AcousticProfile {
  lowShelfHz: number;
  lowShelfDb: number;
  presenceHz: number;
  presenceDb: number;
  presenceQ: number;
  highShelfHz?: number;
  highShelfDb?: number;
  reverbSend: number;
  pitchScale?: number;
}

const ACOUSTIC_PROFILES: Record<InstrumentPreset, AcousticProfile> = {
  om: { lowShelfHz: 136.1, lowShelfDb: 3.0, presenceHz: 520, presenceDb: 1.4, presenceQ: 1.1, highShelfHz: 5200, highShelfDb: -1.0, reverbSend: 0.34 },
  'om-namah-shivaya': { lowShelfHz: 132, lowShelfDb: 2.6, presenceHz: 1750, presenceDb: 1.5, presenceQ: 1.1, highShelfHz: 6000, highShelfDb: 0.4, reverbSend: 0.34 },
  'maha-mrityunjaya': { lowShelfHz: 128, lowShelfDb: 2.8, presenceHz: 1800, presenceDb: 1.6, presenceQ: 1.1, highShelfHz: 6000, highShelfDb: 0.5, reverbSend: 0.34 },
  'om-namo-venkatesaya': { lowShelfHz: 140, lowShelfDb: 2.4, presenceHz: 1800, presenceDb: 1.6, presenceQ: 1.1, highShelfHz: 6200, highShelfDb: 0.6, reverbSend: 0.32 },
  'gayatri-mantra': { lowShelfHz: 160, lowShelfDb: 2.0, presenceHz: 2100, presenceDb: 1.8, presenceQ: 1.1, highShelfHz: 6400, highShelfDb: 0.8, reverbSend: 0.34 },
  'swamiye-sharanam-ayyappa': { lowShelfHz: 135, lowShelfDb: 2.6, presenceHz: 1750, presenceDb: 1.6, presenceQ: 1.1, highShelfHz: 6000, highShelfDb: 0.5, reverbSend: 0.32 },
  'sri-ram-jaya-ram': { lowShelfHz: 145, lowShelfDb: 2.2, presenceHz: 1900, presenceDb: 1.5, presenceQ: 1.1, highShelfHz: 6200, highShelfDb: 0.5, reverbSend: 0.3 },
  'sri-krishna-govind': { lowShelfHz: 155, lowShelfDb: 2.0, presenceHz: 2050, presenceDb: 1.7, presenceQ: 1.1, highShelfHz: 6400, highShelfDb: 0.7, reverbSend: 0.32 },
  'om-gam-ganapataye': { lowShelfHz: 138, lowShelfDb: 2.4, presenceHz: 1850, presenceDb: 1.6, presenceQ: 1.1, highShelfHz: 6000, highShelfDb: 0.5, reverbSend: 0.3 },
  'om-namo-narayanaya': { lowShelfHz: 142, lowShelfDb: 2.4, presenceHz: 1850, presenceDb: 1.5, presenceQ: 1.1, highShelfHz: 6200, highShelfDb: 0.5, reverbSend: 0.32 },
  'om-namo-vasudevaya': { lowShelfHz: 142, lowShelfDb: 2.4, presenceHz: 1850, presenceDb: 1.5, presenceQ: 1.1, highShelfHz: 6200, highShelfDb: 0.5, reverbSend: 0.32 },
  'sri-anjaneyam': { lowShelfHz: 130, lowShelfDb: 2.8, presenceHz: 1950, presenceDb: 1.8, presenceQ: 1.2, highShelfHz: 6200, highShelfDb: 0.6, reverbSend: 0.3 },
  'om-narasimhaya': { lowShelfHz: 124, lowShelfDb: 3.0, presenceHz: 1850, presenceDb: 2.0, presenceQ: 1.2, highShelfHz: 6000, highShelfDb: 0.6, reverbSend: 0.34 },
  'lakshmi-mantram': { lowShelfHz: 165, lowShelfDb: 1.8, presenceHz: 2250, presenceDb: 1.8, presenceQ: 1.1, highShelfHz: 6800, highShelfDb: 0.8, reverbSend: 0.34 },
  'durga-mantra': { lowShelfHz: 150, lowShelfDb: 2.0, presenceHz: 2150, presenceDb: 1.7, presenceQ: 1.1, highShelfHz: 6500, highShelfDb: 0.7, reverbSend: 0.32 },
  'om-saravana-bhava': { lowShelfHz: 142, lowShelfDb: 2.3, presenceHz: 1900, presenceDb: 1.6, presenceQ: 1.1, highShelfHz: 6200, highShelfDb: 0.5, reverbSend: 0.32 },
  'saraswati-mantra': { lowShelfHz: 162, lowShelfDb: 1.8, presenceHz: 2200, presenceDb: 1.7, presenceQ: 1.1, highShelfHz: 6600, highShelfDb: 0.7, reverbSend: 0.34 },
  'surya-mantra': { lowShelfHz: 148, lowShelfDb: 2.1, presenceHz: 2050, presenceDb: 1.7, presenceQ: 1.1, highShelfHz: 6400, highShelfDb: 0.6, reverbSend: 0.32 },
  'shani-mantra': { lowShelfHz: 128, lowShelfDb: 2.8, presenceHz: 1700, presenceDb: 1.6, presenceQ: 1.1, highShelfHz: 5800, highShelfDb: 0.4, reverbSend: 0.34 },
  tanpura: { lowShelfHz: 145, lowShelfDb: 2.0, presenceHz: 1850, presenceDb: 1.5, presenceQ: 1.0, highShelfHz: 5600, highShelfDb: 0.8, reverbSend: 0.24 },
  'shruti-box': { lowShelfHz: 138, lowShelfDb: 2.2, presenceHz: 840, presenceDb: 0.8, presenceQ: 0.95, highShelfHz: 4200, highShelfDb: -1.4, reverbSend: 0.24 },
  bells: { lowShelfHz: 180, lowShelfDb: 0.6, presenceHz: 3200, presenceDb: 1.6, presenceQ: 1.2, highShelfHz: 7400, highShelfDb: 0.8, reverbSend: 0.36 },
  shankha: { lowShelfHz: 220, lowShelfDb: 1.4, presenceHz: 1200, presenceDb: 1.6, presenceQ: 1.2, highShelfHz: 5400, highShelfDb: -0.6, reverbSend: 0.38 },
  damaru: { lowShelfHz: 185, lowShelfDb: 2.4, presenceHz: 1450, presenceDb: 1.2, presenceQ: 1.1, highShelfHz: 5600, highShelfDb: -0.6, reverbSend: 0.3 },
  bansuri: { lowShelfHz: 240, lowShelfDb: 1.0, presenceHz: 1650, presenceDb: 1.4, presenceQ: 1.1, highShelfHz: 6200, highShelfDb: 1.0, reverbSend: 0.28 },
  venu: { lowShelfHz: 260, lowShelfDb: 0.4, presenceHz: 2200, presenceDb: 1.4, presenceQ: 1.1, highShelfHz: 6600, highShelfDb: 0.8, reverbSend: 0.26 },
  shehnai: { lowShelfHz: 220, lowShelfDb: 0.8, presenceHz: 1400, presenceDb: -0.9, presenceQ: 1.4, highShelfHz: 5000, highShelfDb: -1.2, reverbSend: 0.26 },
  nadaswaram: { lowShelfHz: 210, lowShelfDb: 1.2, presenceHz: 1600, presenceDb: -1.1, presenceQ: 1.3, highShelfHz: 5200, highShelfDb: -1.2, reverbSend: 0.3 },
  harmonium: { lowShelfHz: 180, lowShelfDb: 1.6, presenceHz: 1100, presenceDb: 0.8, presenceQ: 1.0, highShelfHz: 5400, highShelfDb: -0.5, reverbSend: 0.2 },
  sundari: { lowShelfHz: 230, lowShelfDb: 0.6, presenceHz: 1850, presenceDb: 0.6, presenceQ: 1.2, highShelfHz: 5200, highShelfDb: -0.8, reverbSend: 0.24 },
  sitar: { lowShelfHz: 190, lowShelfDb: 1.2, presenceHz: 2600, presenceDb: 1.6, presenceQ: 1.2, highShelfHz: 6800, highShelfDb: 1.1, reverbSend: 0.24 },
  veena: { lowShelfHz: 160, lowShelfDb: 2.2, presenceHz: 1450, presenceDb: 1.5, presenceQ: 1.1, highShelfHz: 5800, highShelfDb: 0.9, reverbSend: 0.26 },
  'rudra-veena': { lowShelfHz: 115, lowShelfDb: 2.6, presenceHz: 920, presenceDb: 1.1, presenceQ: 1.0, highShelfHz: 4800, highShelfDb: 0.4, reverbSend: 0.3 },
  chitraveena: { lowShelfHz: 170, lowShelfDb: 1.6, presenceHz: 1950, presenceDb: 1.4, presenceQ: 1.1, highShelfHz: 6200, highShelfDb: 0.9, reverbSend: 0.26 },
  surbahar: { lowShelfHz: 125, lowShelfDb: 2.4, presenceHz: 1400, presenceDb: 1.0, presenceQ: 1.0, highShelfHz: 5200, highShelfDb: 0.6, reverbSend: 0.28 },
  santoor: { lowShelfHz: 210, lowShelfDb: 0.8, presenceHz: 3100, presenceDb: 1.5, presenceQ: 1.1, highShelfHz: 7200, highShelfDb: 1.0, reverbSend: 0.26 },
  swarmandal: { lowShelfHz: 190, lowShelfDb: 0.6, presenceHz: 2950, presenceDb: 1.6, presenceQ: 1.1, highShelfHz: 7400, highShelfDb: 1.2, reverbSend: 0.3 },
  violin: { lowShelfHz: 220, lowShelfDb: 1.0, presenceHz: 1900, presenceDb: 1.0, presenceQ: 1.2, highShelfHz: 6000, highShelfDb: -0.4, reverbSend: 0.24 },
  sarod: { lowShelfHz: 150, lowShelfDb: 2.2, presenceHz: 1350, presenceDb: 1.3, presenceQ: 1.1, highShelfHz: 5600, highShelfDb: 0.6, reverbSend: 0.22 },
  esraj: { lowShelfHz: 175, lowShelfDb: 1.8, presenceHz: 1750, presenceDb: 1.2, presenceQ: 1.1, highShelfHz: 5800, highShelfDb: 0.4, reverbSend: 0.26 },
  mandolin: { lowShelfHz: 240, lowShelfDb: 0.4, presenceHz: 3000, presenceDb: 1.4, presenceQ: 1.1, highShelfHz: 7000, highShelfDb: 0.8, reverbSend: 0.22 },
  tabla: { lowShelfHz: 110, lowShelfDb: 2.6, presenceHz: 2400, presenceDb: 1.4, presenceQ: 1.3, highShelfHz: 6800, highShelfDb: 0.8, reverbSend: 0.14 },
  mridangam: { lowShelfHz: 105, lowShelfDb: 2.4, presenceHz: 2100, presenceDb: 1.3, presenceQ: 1.2, highShelfHz: 6600, highShelfDb: 0.7, reverbSend: 0.16 },
  pakhawaj: { lowShelfHz: 95, lowShelfDb: 3.0, presenceHz: 1750, presenceDb: 1.2, presenceQ: 1.2, highShelfHz: 6000, highShelfDb: 0.5, reverbSend: 0.18 },
  dholak: { lowShelfHz: 115, lowShelfDb: 2.2, presenceHz: 1950, presenceDb: 1.2, presenceQ: 1.2, highShelfHz: 6400, highShelfDb: 0.6, reverbSend: 0.16 },
  khol: { lowShelfHz: 130, lowShelfDb: 1.6, presenceHz: 2650, presenceDb: 1.4, presenceQ: 1.2, highShelfHz: 6800, highShelfDb: 0.8, reverbSend: 0.18 },
  thavil: { lowShelfHz: 95, lowShelfDb: 2.6, presenceHz: 2200, presenceDb: 1.4, presenceQ: 1.2, highShelfHz: 6600, highShelfDb: 0.7, reverbSend: 0.2 },
  ghatam: { lowShelfHz: 120, lowShelfDb: 2.2, presenceHz: 2500, presenceDb: 1.6, presenceQ: 1.4, highShelfHz: 6800, highShelfDb: 0.9, reverbSend: 0.16 },
  kanjira: { lowShelfHz: 135, lowShelfDb: 1.4, presenceHz: 3200, presenceDb: 1.5, presenceQ: 1.2, highShelfHz: 7200, highShelfDb: 0.8, reverbSend: 0.16 },
  morsing: { lowShelfHz: 165, lowShelfDb: 1.0, presenceHz: 2800, presenceDb: 1.6, presenceQ: 1.3, highShelfHz: 7000, highShelfDb: 0.7, reverbSend: 0.18 },
  manjira: { lowShelfHz: 320, lowShelfDb: -1.5, presenceHz: 4200, presenceDb: 1.4, presenceQ: 1.1, highShelfHz: 7800, highShelfDb: -0.6, reverbSend: 0.3 },
};

const DEFAULT_ASSETS: Record<InstrumentPreset, ExternalAudioAsset> = {
  om: {
    id: 'om',
    url: '/audio/instruments/om.mp3',
    title: 'Sacred Vedic Om Mantra Chanting (136.1 Hz Resonance)',
    attribution: 'Soothing Vocal Om Mantra Chanting (Archive.org CC BY 3.0)',
    baseBpm: 60,
    crossfadeSec: 2.4,
    isCustom: false,
    sourceType: 'manifest',
  },
  'om-namah-shivaya': {
    id: 'om-namah-shivaya',
    url: '/audio/instruments/om-namah-shivaya.mp3?v=8',
    title: 'Om Namah Shivaya — Authentic Panchakshara Temple Chanting',
    attribution: 'Original Traditional Musical Shiva Panchakshara Chanting (Archive.org)',
    baseBpm: 66,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'maha-mrityunjaya': {
    id: 'maha-mrityunjaya',
    url: '/audio/instruments/maha-mrityunjaya.mp3?v=8',
    title: 'Maha Mrityunjaya Mantra — Authentic Vedic Healing Chanting',
    attribution: 'Original Traditional Musical Maha Mrityunjaya Chanting (Archive.org)',
    baseBpm: 64,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'om-namo-venkatesaya': {
    id: 'om-namo-venkatesaya',
    url: '/audio/instruments/om-namo-venkatesaya.mp3?v=8',
    title: 'Om Namo Venkatesaya — Original Tirumala Musical Chanting',
    attribution: 'Original Traditional Om Namo Venkatesaya Devotional Chanting (Archive.org)',
    baseBpm: 64,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'gayatri-mantra': {
    id: 'gayatri-mantra',
    url: '/audio/instruments/gayatri-mantra.mp3?v=8',
    title: 'Gayatri Mantra — Authentic Vedic Musical Mahamantra Chanting',
    attribution: 'Original Traditional Musical Gayatri Mantra Chanting (Archive.org)',
    baseBpm: 62,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'swamiye-sharanam-ayyappa': {
    id: 'swamiye-sharanam-ayyappa',
    url: '/audio/instruments/swamiye-sharanam-ayyappa.mp3?v=8',
    title: 'Swamiye Sharanam Ayyappa — Original Sabarimala Devotional Chant',
    attribution: 'Original Traditional Sabarimala Ayyappa Sharanam Chanting (Archive.org)',
    baseBpm: 68,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'sri-ram-jaya-ram': {
    id: 'sri-ram-jaya-ram',
    url: '/audio/instruments/sri-ram-jaya-ram.mp3?v=8',
    title: 'Sri Ram Jaya Ram Jaya Jaya Ram — Original Taraka Sankirtan',
    attribution: 'Original Traditional Musical Sri Ram Taraka Mantra Chanting (Archive.org)',
    baseBpm: 72,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'sri-krishna-govind': {
    id: 'sri-krishna-govind',
    url: '/audio/instruments/sri-krishna-govind.mp3?v=8',
    title: 'Sri Krishna Govind Hare Murari — Original Vrindavan Chanting',
    attribution: 'Original Traditional Vrindavan Krishna Devotional Chanting (Archive.org)',
    baseBpm: 72,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'om-gam-ganapataye': {
    id: 'om-gam-ganapataye',
    url: '/audio/instruments/om-gam-ganapataye.mp3?v=8',
    title: 'Om Gam Ganapataye Namaha — Original Ganesha Musical Chanting',
    attribution: 'Original Traditional Ganesha Moola Mantra Chanting (Archive.org)',
    baseBpm: 68,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'om-namo-narayanaya': {
    id: 'om-namo-narayanaya',
    url: '/audio/instruments/om-namo-narayanaya.mp3?v=9',
    title: 'Om Namo Narayanaya — Original Serene Temple Musical Chanting',
    attribution: 'Original Traditional Male Vocal Ashtakshara Narayana Chanting (Archive.org)',
    baseBpm: 64,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'om-namo-vasudevaya': {
    id: 'om-namo-vasudevaya',
    url: '/audio/instruments/om-namo-vasudevaya.mp3?v=8',
    title: 'Om Namo Bhagavate Vasudevaya — Original Dwadashakshara Chant',
    attribution: 'Original Traditional Musical Vasudevaya Mantra Chanting (Archive.org)',
    baseBpm: 64,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'sri-anjaneyam': {
    id: 'sri-anjaneyam',
    url: '/audio/instruments/sri-anjaneyam.mp3?v=9',
    title: 'Sri Anjaneyam — Original Manojavam Hanuman Dhyana Chanting',
    attribution: 'Original Traditional Male Vocal & Chorus Hanuman Mantra Chanting (Archive.org)',
    baseBpm: 68,
    crossfadeSec: 1.4,
    isCustom: false,
    sourceType: 'manifest',
  },
  'om-narasimhaya': {
    id: 'om-narasimhaya',
    url: '/audio/instruments/om-narasimhaya.mp3?v=8',
    title: 'Om Narasimhaya — Original Ugram Viram Narasimha Musical Chant',
    attribution: 'Original Traditional Musical Narasimha Maha Mantra Chanting (Archive.org)',
    baseBpm: 70,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'lakshmi-mantram': {
    id: 'lakshmi-mantram',
    url: '/audio/instruments/lakshmi-mantram.mp3?v=10',
    title: 'Lakshmi Mantram — Original Sri Mahalakshmi Ashtakam Chanting',
    attribution: 'Original Native Indian Devotional Sri Mahalakshmi Ashtakam Recital (Archive.org)',
    baseBpm: 66,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'durga-mantra': {
    id: 'durga-mantra',
    url: '/audio/instruments/durga-mantra.mp3?v=8',
    title: 'Durga Mantra — Original Mahishasura Mardini Stotram Chanting',
    attribution: 'Original Traditional Aigiri Nandini Devi Devotional Chanting (Archive.org)',
    baseBpm: 76,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'om-saravana-bhava': {
    id: 'om-saravana-bhava',
    url: '/audio/instruments/om-saravana-bhava.mp3?v=8',
    title: 'Subrahmanya Bhujangam — Original Lord Murugan Temple Chanting',
    attribution: 'Original Traditional Sri Subrahmanya Bhujangam Recital (Archive.org)',
    baseBpm: 70,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'saraswati-mantra': {
    id: 'saraswati-mantra',
    url: '/audio/instruments/saraswati-mantra.mp3?v=8',
    title: 'Saraswati Vandana — Original Maa Saraswati Musical Chanting',
    attribution: 'Original Traditional Musical Saraswati Vandana Chanting (Archive.org)',
    baseBpm: 68,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'surya-mantra': {
    id: 'surya-mantra',
    url: '/audio/instruments/surya-mantra.mp3?v=8',
    title: 'Aditya Hrudayam — Original Classical Surya Devotional Chanting',
    attribution: 'Bombay Sisters — Traditional Classical Aditya Hrudayam Chanting (Archive.org)',
    baseBpm: 72,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  'shani-mantra': {
    id: 'shani-mantra',
    url: '/audio/instruments/shani-mantra.mp3?v=8',
    title: 'Shani Maha Mantra — Original Neelanjana Samabhasam Chanting',
    attribution: 'Original Traditional Navagraha Shani Mantra Chanting (Archive.org)',
    baseBpm: 66,
    crossfadeSec: 1.1,
    isCustom: false,
    sourceType: 'manifest',
  },
  tanpura: {
    id: 'tanpura',
    url: '/audio/instruments/tanpura.mp3',
    title: 'Concert Miraj Tanpura Drone (C# / Kali 1)',
    attribution: 'Studio 12-Pitch Tanpura Drone Archive',
    baseBpm: 72,
    crossfadeSec: 2.5,
    isCustom: false,
    sourceType: 'manifest',
  },
  'shruti-box': {
    id: 'shruti-box',
    url: 'synth://shruti-box',
    title: 'Authentic Hand-Pumped Shruti Box (Surpeti Sa–Pa–Sa Free-Reed Drone)',
    attribution: 'Physically-Modeled Teak Surpeti Free-Reed Acoustic Engine (Kali 1 / C#)',
    baseBpm: 70,
    crossfadeSec: 2.5,
    isCustom: false,
    sourceType: 'manifest',
  },
  bells: {
    id: 'bells',
    url: '/audio/instruments/bells.mp3?v=4',
    title: 'Sacred Hindu Mandir Brass Ghanta Bells (Pure Sanctum Recording)',
    attribution: 'Authentic Indian Village Mandir Brass Ghanta Archive (Loudness-Mastered)',
    baseBpm: 68,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  shankha: {
    id: 'shankha',
    url: '/audio/instruments/shankha.mp3?v=4',
    title: 'Authentic Hindu Puja Dakshinavarti Shankhanaad (3 Sacred Calls)',
    attribution: 'Authentic Temple Puja Conch Shell Archive (Sanctum Resonance Master)',
    baseBpm: 64,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  damaru: {
    id: 'damaru',
    url: '/audio/instruments/damaru.mp3?v=11',
    title: 'Authentic Shiva Damaru (Studio-Clean Solo Indian Damru)',
    attribution: 'rsn267 — Studio AKG P420 Solo Indian Damru Recording (Noise-Gated Clean Master)',
    baseBpm: 100,
    crossfadeSec: 1.2,
    isCustom: false,
    sourceType: 'manifest',
  },
  bansuri: {
    id: 'bansuri',
    url: '/audio/instruments/bansuri.mp3',
    title: 'Bass Bansuri Bamboo Flute Solo (Tonic E)',
    attribution: 'Bansuri Sample E Bass (Wikimedia Commons Public Domain)',
    baseBpm: 76,
    crossfadeSec: 2.0,
    isCustom: false,
    sourceType: 'manifest',
  },
  venu: {
    id: 'venu',
    url: '/audio/instruments/venu.mp3?v=5',
    title: 'Carnatic 8-Hole Venu Bamboo Flute Solo (Raga Hindolam)',
    attribution: 'Vidwan N. Ramani — Carnatic Classical Venu Flute Recital (Archive.org)',
    baseBpm: 84,
    crossfadeSec: 2.0,
    isCustom: false,
    sourceType: 'manifest',
  },
  shehnai: {
    id: 'shehnai',
    url: '/audio/instruments/shehnai.mp3',
    title: 'Classical Temple Shehnai Solo Recital',
    attribution: 'Pandit Ashok Kumar Chourasiya — National Cultural Audiovisual Archives (ICCR)',
    baseBpm: 84,
    crossfadeSec: 2.0,
    isCustom: false,
    sourceType: 'manifest',
  },
  nadaswaram: {
    id: 'nadaswaram',
    url: '/audio/instruments/nadaswaram.mp3',
    title: 'South Indian Temple Nadaswaram Solo (Alapana)',
    attribution: 'T. N. Rajarathnam Pillai — All India Radio / DLI Classical Archive',
    baseBpm: 86,
    crossfadeSec: 2.0,
    isCustom: false,
    sourceType: 'manifest',
  },
  harmonium: {
    id: 'harmonium',
    url: '/audio/instruments/harmonium.mp3?v=4',
    title: 'Classical Indian Reed Harmonium Solo (Active Melodic Recital)',
    attribution: 'Shri Suyog Kundalkar — National Cultural Audiovisual Archives (NCAA)',
    baseBpm: 84,
    crossfadeSec: 1.8,
    isCustom: false,
    sourceType: 'manifest',
  },
  sundari: {
    id: 'sundari',
    url: '/audio/instruments/sundari.mp3?v=5',
    title: 'Temple Sundari Double-Reed Ensemble Recital',
    attribution: 'Veerbhadrappa R. — Digital Library of India Archive (Archive.org)',
    baseBpm: 88,
    crossfadeSec: 1.9,
    isCustom: false,
    sourceType: 'manifest',
  },
  sitar: {
    id: 'sitar',
    url: '/audio/instruments/sitar.mp3',
    title: 'Classical Sitar Solo in Raga Yaman',
    attribution: 'Raga Yaman Solo Sitar (Wikimedia Commons CC BY-SA 3.0)',
    baseBpm: 84,
    crossfadeSec: 1.8,
    isCustom: false,
    sourceType: 'manifest',
  },
  veena: {
    id: 'veena',
    url: '/audio/instruments/veena.mp3',
    title: 'Carnatic Saraswati Veena Solo (Raga Kiravani)',
    attribution: 'L. Ramakrishnan — Saraswati Veena (Wikimedia Commons CC0)',
    baseBpm: 78,
    crossfadeSec: 2.0,
    isCustom: false,
    sourceType: 'manifest',
  },
  'rudra-veena': {
    id: 'rudra-veena',
    url: '/audio/instruments/rudra-veena.mp3?v=5',
    title: 'Classical Dhrupad Rudra Veena (Been) Solo Recital',
    attribution: 'Ustad Zia Mohiuddin Dagar — National Cultural Audiovisual Archives (CCRT)',
    baseBpm: 66,
    crossfadeSec: 2.2,
    isCustom: false,
    sourceType: 'manifest',
  },
  chitraveena: {
    id: 'chitraveena',
    url: '/audio/instruments/chitraveena.mp3?v=5',
    title: 'Carnatic Chitraveena (Gottuvadyam) Classical Recital',
    attribution: 'Classical Gottuvadyam / Chitraveena Recital Archive (Archive.org)',
    baseBpm: 80,
    crossfadeSec: 2.0,
    isCustom: false,
    sourceType: 'manifest',
  },
  surbahar: {
    id: 'surbahar',
    url: '/audio/instruments/surbahar.mp3?v=5',
    title: 'Deep Bass Surbahar Classical Alap Recital',
    attribution: 'Ustad Imrat Khan & Ustad Vilayat Khan — National Cultural Audiovisual Archives (NCAA)',
    baseBpm: 68,
    crossfadeSec: 2.2,
    isCustom: false,
    sourceType: 'manifest',
  },
  santoor: {
    id: 'santoor',
    url: '/audio/instruments/santoor.mp3',
    title: 'Kashmiri Classical Santoor Solo Recital',
    attribution: 'Ustad Harjinder Pal Singh — National Cultural Audiovisual Archives (ICCR)',
    baseBpm: 88,
    crossfadeSec: 1.8,
    isCustom: false,
    sourceType: 'manifest',
  },
  swarmandal: {
    id: 'swarmandal',
    url: 'synth://swarmandal',
    title: 'Authentic Classical Swarmandal Plucked Raga Harp (Raga Yaman)',
    attribution: 'Physically-Modeled Karplus-Strong Swarmandal Harp Engine (C# Kalyan Thaat)',
    baseBpm: 82,
    crossfadeSec: 2.2,
    isCustom: false,
    sourceType: 'manifest',
  },
  violin: {
    id: 'violin',
    url: '/audio/instruments/violin.mp3',
    title: 'Carnatic Classical Solo Violin',
    attribution: 'Arunachal Karthik — Carnatic Violin Recital Archive',
    baseBpm: 82,
    crossfadeSec: 2.0,
    isCustom: false,
    sourceType: 'manifest',
  },
  sarod: {
    id: 'sarod',
    url: '/audio/instruments/sarod.mp3',
    title: 'Hindustani Classical Sarod Solo Recital',
    attribution: 'Dr. Rajeev Chakraborty — National Cultural Audiovisual Archives (ICCR)',
    baseBpm: 82,
    crossfadeSec: 2.0,
    isCustom: false,
    sourceType: 'manifest',
  },
  esraj: {
    id: 'esraj',
    url: '/audio/instruments/esraj.mp3',
    title: 'Bowed Indian Classical String Solo (Esraj / Sarangi Lineage)',
    attribution: 'Ustad Fayyaz Khan — National Cultural Audiovisual Archives (ICCR)',
    baseBpm: 78,
    crossfadeSec: 2.0,
    isCustom: false,
    sourceType: 'manifest',
  },
  mandolin: {
    id: 'mandolin',
    url: '/audio/instruments/mandolin.mp3?v=5',
    title: 'Carnatic Classical Mandolin Solo Recital',
    attribution: 'Mandolin U. Srinivas — Carnatic Classical Archive (Archive.org)',
    baseBpm: 90,
    crossfadeSec: 1.8,
    isCustom: false,
    sourceType: 'manifest',
  },
  tabla: {
    id: 'tabla',
    url: '/audio/instruments/tabla.mp3',
    title: 'Authentic Acoustic Tabla Solo',
    attribution: 'Acoustic Tabla Recording (Wikimedia Commons CC BY-SA 3.0)',
    baseBpm: 92,
    crossfadeSec: 1.5,
    isCustom: false,
    sourceType: 'manifest',
  },
  mridangam: {
    id: 'mridangam',
    url: '/audio/instruments/mridangam.mp3',
    title: 'Carnatic Classical Mridangam Solo',
    attribution: 'Shri V. Gopalkrishnan — National Cultural Audiovisual Archives (CCRT)',
    baseBpm: 92,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  pakhawaj: {
    id: 'pakhawaj',
    url: '/audio/instruments/pakhawaj.mp3?v=4',
    title: 'Pure Unaccompanied Hindustani Classical Pakhawaj Solo (Dhrupad)',
    attribution: 'National Cultural Audiovisual Archives — CCRT Pakhawaj Solo Recital',
    baseBpm: 92,
    crossfadeSec: 1.5,
    isCustom: false,
    sourceType: 'manifest',
  },
  dholak: {
    id: 'dholak',
    url: '/audio/instruments/dholak.mp3?v=5',
    title: 'Authentic North Indian Dholak Percussion Solo',
    attribution: 'Babulal — Digital Library of India Percussion Archive (Archive.org)',
    baseBpm: 94,
    crossfadeSec: 1.5,
    isCustom: false,
    sourceType: 'manifest',
  },
  khol: {
    id: 'khol',
    url: '/audio/instruments/khol.mp3?v=5',
    title: 'Vaishnava Sankirtan Drum Solo (Sri Khol / Pung Lineage)',
    attribution: 'Kirti Singh — Digital Library of India Percussion Archive (Archive.org)',
    baseBpm: 100,
    crossfadeSec: 1.5,
    isCustom: false,
    sourceType: 'manifest',
  },
  thavil: {
    id: 'thavil',
    url: '/audio/instruments/thavil.mp3?v=5',
    title: 'South Indian Temple Thavil Percussion Solo',
    attribution: 'V. A. Shanmugasundram Pillai — Digital Library of India Archive (Archive.org)',
    baseBpm: 96,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  ghatam: {
    id: 'ghatam',
    url: '/audio/instruments/ghatam.mp3',
    title: 'Carnatic Classical Ghatam Percussion Solo',
    attribution: 'Shri T. H. Vinayakram — National Cultural Audiovisual Archives (ICCR)',
    baseBpm: 94,
    crossfadeSec: 1.6,
    isCustom: false,
    sourceType: 'manifest',
  },
  kanjira: {
    id: 'kanjira',
    url: '/audio/instruments/kanjira.mp3?v=5',
    title: 'Carnatic Classical Kanjira Frame-Drum Solo',
    attribution: 'G. Harishankar — Digital Library of India Percussion Archive (Archive.org)',
    baseBpm: 96,
    crossfadeSec: 1.5,
    isCustom: false,
    sourceType: 'manifest',
  },
  morsing: {
    id: 'morsing',
    url: '/audio/instruments/morsing.mp3?v=5',
    title: 'Authentic Indian Morsing / Morchang Percussion Solo',
    attribution: 'Kammu Khan — Digital Library of India Percussion Archive (Archive.org)',
    baseBpm: 98,
    crossfadeSec: 1.5,
    isCustom: false,
    sourceType: 'manifest',
  },
  manjira: {
    id: 'manjira',
    url: '/audio/instruments/manjira.mp3',
    title: 'Sacred Brass Manjira & Kartal Temple Cymbals',
    attribution: 'Authentic Acoustic Brass Finger Cymbals (Wikimedia Commons)',
    baseBpm: 90,
    crossfadeSec: 1.8,
    isCustom: false,
    sourceType: 'manifest',
  },
};

export interface SoundEngineSnapshot {
  preset: SoundPreset;
  isPlaying: boolean;
  loadingPreset: InstrumentPreset | null;
  error: string | null;
  bpm: number;
  volume: number;
  loopEnabled: boolean;
  templeAcoustics: boolean;
  originalPitchLock: boolean;
  manifestUrl: string;
  assets: Record<InstrumentPreset, ExternalAudioAsset>;
}

interface ActiveVoice {
  source: AudioBufferSourceNode;
  gain: GainNode;
}

type EngineListener = (snapshot: SoundEngineSnapshot) => void;

/**
 * Authentic Indian Classical External Audio Recording Engine
 *
 * Plays real, loudness-mastered studio & archival recordings for Om and all 12 Indian
 * classical solo instruments (Tanpura, Temple Bells, Bansuri, Shehnai, Harmonium, Sitar,
 * Saraswati Veena, Santoor, Carnatic Violin, Sarod, Tabla, Mridangam) loaded as external
 * assets from `/audio/manifest.json` or any custom external URL / JSON manifest / local file.
 */
class SacredSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private highPassEq: BiquadFilterNode | null = null;
  private lowShelfEq: BiquadFilterNode | null = null;
  private presenceEq: BiquadFilterNode | null = null;
  private highShelfEq: BiquadFilterNode | null = null;
  private reverbConvolver: ConvolverNode | null = null;
  private reverbGain: GainNode | null = null;
  private omAnchorOsc: OscillatorNode | null = null;
  private omAnchorGain: GainNode | null = null;

  private assets: Record<InstrumentPreset, ExternalAudioAsset>;
  private bufferCache = new Map<string, AudioBuffer>();
  private bufferGainCache = new Map<string, number>();
  private inFlightDecodes = new Map<string, Promise<AudioBuffer>>();
  private manifestLoaded = false;
  private manifestPromise: Promise<void> | null = null;
  private manifestUrl = DEFAULT_MANIFEST_URL;

  private activeVoices: ActiveVoice[] = [];
  private loopTimer: number | null = null;
  private stopTimer: number | null = null;

  private currentPreset: SoundPreset = 'om';
  private loadingPreset: InstrumentPreset | null = null;
  private lastError: string | null = null;
  private volume = 0.52;
  private bpm = 82;
  private loopEnabled = true;
  private templeAcoustics = false;
  private originalPitchLock = true;
  private playing = false;
  private sessionId = 0;

  private listeners = new Set<EngineListener>();
  private fullFreqBuf: Uint8Array<ArrayBuffer> = new Uint8Array(new ArrayBuffer(1024));

  constructor() {
    this.assets = this.cloneDefaultAssets();
    this.hydrateCustomAssetsFromStorage();
    if (typeof window !== 'undefined') {
      try {
        const savedLoop = localStorage.getItem('onlydevotional9_sound_loop_v1');
        if (savedLoop === 'false') {
          this.loopEnabled = false;
        }
      } catch {
        // ignore storage errors
      }
    }
  }

  private cloneDefaultAssets(): Record<InstrumentPreset, ExternalAudioAsset> {
    const out = {} as Record<InstrumentPreset, ExternalAudioAsset>;
    for (const id of INSTRUMENT_IDS) {
      out[id] = { ...DEFAULT_ASSETS[id] };
    }
    return out;
  }

  private hydrateCustomAssetsFromStorage(): void {
    if (typeof window === 'undefined') return;
    try {
      const raw = localStorage.getItem(CUSTOM_ASSETS_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<Record<InstrumentPreset, ExternalAudioAsset>>;
      for (const id of INSTRUMENT_IDS) {
        const saved = parsed[id];
        if (saved && typeof saved.url === 'string' && saved.url.trim().length > 0) {
          this.assets[id] = {
            ...this.assets[id],
            url: saved.url.trim(),
            title:
              typeof saved.title === 'string' && saved.title.trim().length > 0
                ? saved.title.trim()
                : `Custom ${id} recording`,
            attribution:
              typeof saved.attribution === 'string'
                ? saved.attribution
                : 'Custom external audio URL',
            baseBpm:
              typeof saved.baseBpm === 'number' && saved.baseBpm >= 48 && saved.baseBpm <= 144
                ? saved.baseBpm
                : this.assets[id].baseBpm,
            crossfadeSec:
              typeof saved.crossfadeSec === 'number' && saved.crossfadeSec >= 0.2
                ? saved.crossfadeSec
                : this.assets[id].crossfadeSec,
            isCustom: true,
            sourceType: 'url',
          };
        }
      }
    } catch {
      // ignore corrupted storage
    }
  }

  private persistCustomAssetsToStorage(): void {
    if (typeof window === 'undefined') return;
    try {
      const customOnly: Partial<Record<InstrumentPreset, ExternalAudioAsset>> = {};
      for (const id of INSTRUMENT_IDS) {
        const asset = this.assets[id];
        // Persist external URL overrides (local File buffers are session-scoped)
        if (asset.isCustom && asset.sourceType === 'url') {
          customOnly[id] = asset;
        }
      }
      if (Object.keys(customOnly).length === 0) {
        localStorage.removeItem(CUSTOM_ASSETS_STORAGE_KEY);
      } else {
        localStorage.setItem(CUSTOM_ASSETS_STORAGE_KEY, JSON.stringify(customOnly));
      }
    } catch {
      // ignore storage quota errors
    }
  }

  private notify(): void {
    const snap = this.getSnapshot();
    for (const listener of this.listeners) {
      try {
        listener(snap);
      } catch {
        // isolate subscriber errors
      }
    }
  }

  public subscribe(listener: EngineListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getSnapshot(): SoundEngineSnapshot {
    const clonedAssets = {} as Record<InstrumentPreset, ExternalAudioAsset>;
    for (const id of INSTRUMENT_IDS) {
      clonedAssets[id] = { ...this.assets[id] };
    }
    return {
      preset: this.currentPreset,
      isPlaying: this.isRunning(),
      loadingPreset: this.loadingPreset,
      error: this.lastError,
      bpm: this.bpm,
      volume: this.volume,
      loopEnabled: this.loopEnabled,
      templeAcoustics: this.templeAcoustics,
      originalPitchLock: this.originalPitchLock,
      manifestUrl: this.manifestUrl,
      assets: clonedAssets,
    };
  }

  private createTempleImpulseBuffer(ctx: AudioContext): AudioBuffer {
    const duration = 2.1;
    const sampleRate = ctx.sampleRate || 44100;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const channel = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i += 1) {
        const t = i / length;
        const decay = Math.pow(1 - t, 2.75);
        const white = (Math.random() * 2 - 1) * decay;
        // Soft warm stone-temple damping (gentle low-pass tail)
        lp = lp * 0.72 + white * 0.28;
        channel[i] = lp * 0.55;
      }
    }
    return impulse;
  }

  private applyAcousticProfile(preset: InstrumentPreset): void {
    if (
      !this.ctx ||
      !this.lowShelfEq ||
      !this.presenceEq ||
      !this.highShelfEq ||
      !this.reverbGain
    ) {
      return;
    }
    const p = ACOUSTIC_PROFILES[preset] || ACOUSTIC_PROFILES.om;
    const now = this.ctx.currentTime;
    // Pure Studio Original mode (default) preserves exact acoustic tone with subtle harshness control
    if (!this.templeAcoustics) {
      this.lowShelfEq.frequency.setTargetAtTime(p.lowShelfHz, now, 0.08);
      this.lowShelfEq.gain.setTargetAtTime(p.lowShelfDb * 0.2, now, 0.08);
      this.presenceEq.frequency.setTargetAtTime(p.presenceHz, now, 0.08);
      this.presenceEq.Q.setTargetAtTime(p.presenceQ, now, 0.08);
      this.presenceEq.gain.setTargetAtTime(p.presenceDb * 0.25, now, 0.08);
      this.highShelfEq.frequency.setTargetAtTime(p.highShelfHz ?? 6000, now, 0.08);
      this.highShelfEq.gain.setTargetAtTime((p.highShelfDb ?? 0) * 0.35, now, 0.08);
      this.reverbGain.gain.setTargetAtTime(0, now, 0.1);
      return;
    }
    this.lowShelfEq.frequency.setTargetAtTime(p.lowShelfHz, now, 0.08);
    this.lowShelfEq.gain.setTargetAtTime(p.lowShelfDb * 0.65, now, 0.08);
    this.presenceEq.frequency.setTargetAtTime(p.presenceHz, now, 0.08);
    this.presenceEq.Q.setTargetAtTime(p.presenceQ, now, 0.08);
    this.presenceEq.gain.setTargetAtTime(p.presenceDb * 0.65, now, 0.08);
    this.highShelfEq.frequency.setTargetAtTime(p.highShelfHz ?? 6000, now, 0.08);
    this.highShelfEq.gain.setTargetAtTime((p.highShelfDb ?? 0) * 0.7, now, 0.08);
    this.reverbGain.gain.setTargetAtTime(Math.min(0.24, p.reverbSend * 0.65), now, 0.12);
  }

  public setTempleAcoustics(enabled: boolean): void {
    this.templeAcoustics = enabled;
    if (this.currentPreset !== 'off') {
      this.applyAcousticProfile(this.currentPreset);
    }
    this.notify();
  }

  public setOriginalPitchLock(locked: boolean): void {
    this.originalPitchLock = locked;
    if (this.playing && this.ctx && this.currentPreset !== 'off') {
      const rate = this.computePlaybackRate(this.currentPreset);
      const now = this.ctx.currentTime;
      for (const voice of this.activeVoices) {
        try {
          voice.source.playbackRate.setTargetAtTime(rate, now, 0.1);
        } catch {
          // ignore
        }
      }
    }
    this.notify();
  }

  public setLoopEnabled(enabled: boolean): void {
    if (this.loopEnabled === enabled) return;
    this.loopEnabled = enabled;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('onlydevotional9_sound_loop_v1', String(enabled));
      } catch {
        // ignore storage errors
      }
    }
    this.notify();
  }

  public getLoopEnabled(): boolean {
    return this.loopEnabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      this.highPassEq = ctx.createBiquadFilter();
      this.highPassEq.type = 'highpass';
      this.highPassEq.frequency.value = 32;
      this.highPassEq.Q.value = 0.7;

      this.lowShelfEq = ctx.createBiquadFilter();
      this.lowShelfEq.type = 'lowshelf';
      this.lowShelfEq.frequency.value = 140;
      this.lowShelfEq.gain.value = 0;

      this.presenceEq = ctx.createBiquadFilter();
      this.presenceEq.type = 'peaking';
      this.presenceEq.frequency.value = 1600;
      this.presenceEq.Q.value = 1.1;
      this.presenceEq.gain.value = 0;

      this.highShelfEq = ctx.createBiquadFilter();
      this.highShelfEq.type = 'highshelf';
      this.highShelfEq.frequency.value = 6000;
      this.highShelfEq.gain.value = 0;

      this.reverbConvolver = ctx.createConvolver();
      this.reverbConvolver.buffer = this.createTempleImpulseBuffer(ctx);

      this.reverbGain = ctx.createGain();
      this.reverbGain.gain.value = 0;

      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -3;
      this.compressor.knee.value = 8;
      this.compressor.ratio.value = 2.0;
      this.compressor.attack.value = 0.008;
      this.compressor.release.value = 0.18;

      this.masterGain = ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      this.analyser.smoothingTimeConstant = 0.84;
      this.analyser.minDecibels = -88;
      this.analyser.maxDecibels = -14;

      // Mastering signal path: voices -> highPass -> lowShelf -> presence -> highShelf -> dry + temple reverb -> compressor -> masterGain + analyser
      this.highPassEq.connect(this.lowShelfEq);
      this.lowShelfEq.connect(this.presenceEq);
      this.presenceEq.connect(this.highShelfEq);
      this.highShelfEq.connect(this.compressor);
      this.highShelfEq.connect(this.reverbConvolver);
      this.reverbConvolver.connect(this.reverbGain);
      this.reverbGain.connect(this.compressor);

      this.compressor.connect(this.masterGain);
      this.compressor.connect(this.analyser);
      this.masterGain.connect(ctx.destination);
    }

    return this.ctx;
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  /** Helper: extract interpolated normalized spectral energy centered on a target frequency (Hz) */
  private sampleBandHz(
    bins: Uint8Array<ArrayBuffer>,
    sampleRate: number,
    fftSize: number,
    centerHz: number,
    bandwidthHz: number,
    volScale: number
  ): number {
    const hzPerBin = sampleRate / fftSize;
    const lowBin = Math.max(0, Math.floor((centerHz - bandwidthHz) / hzPerBin));
    const highBin = Math.min(bins.length - 1, Math.ceil((centerHz + bandwidthHz) / hzPerBin));
    let weightedSum = 0;
    let weightTotal = 0;
    for (let b = lowBin; b <= highBin; b += 1) {
      const binHz = b * hzPerBin;
      const dist = Math.abs(binHz - centerHz);
      const weight = Math.max(0.15, 1 - dist / Math.max(1, bandwidthHz * 1.15));
      weightedSum += (bins[b] / 255) * weight;
      weightTotal += weight;
    }
    return weightTotal > 0 ? Math.min(1, (weightedSum / weightTotal) * volScale) : 0;
  }

  public sampleAudio(
    freqData: Uint8Array<ArrayBuffer>,
    timeData: Uint8Array<ArrayBuffer>
  ): {
    bass: number;
    mid: number;
    treble: number;
    rms: number;
    active: boolean;
    sampleRate: number;
    /** 136.1 Hz Cosmic Om fundamental ('A' resonance) energy [0..1] */
    omFundamental: number;
    /** 272.2 Hz 2nd harmonic ('U' heart resonance) energy [0..1] */
    omHarmonic2: number;
    /** 408.3 Hz & 544.4 Hz 3rd/4th harmonics ('M' crown shimmer) energy [0..1] */
    omHarmonic3: number;
    /** Combined weighted Om chant frequency resonance [0..1] */
    omResonance: number;
    /** Dominant vocal/mantra pitch in Hz (60–1200 Hz) */
    dominantHz: number;
  } {
    const active = this.isRunning() && this.volume > 0.001 && Boolean(this.analyser);
    if (!active || !this.analyser || !this.ctx) {
      freqData.fill(0);
      timeData.fill(128);
      return {
        bass: 0,
        mid: 0,
        treble: 0,
        rms: 0,
        active: false,
        sampleRate: 44100,
        omFundamental: 0,
        omHarmonic2: 0,
        omHarmonic3: 0,
        omResonance: 0,
        dominantHz: 136.1,
      };
    }

    const binCount = this.analyser.frequencyBinCount;
    if (this.fullFreqBuf.length !== binCount) {
      this.fullFreqBuf = new Uint8Array(new ArrayBuffer(binCount));
    }

    this.analyser.getByteFrequencyData(this.fullFreqBuf);
    this.analyser.getByteTimeDomainData(timeData);

    const sampleRate = this.ctx.sampleRate || 44100;
    const fftSize = this.analyser.fftSize || 2048;
    const hzPerBin = sampleRate / fftSize;

    // Gently scale visual energy by master volume while keeping quiet meditation listening expressive
    const volScale = 0.42 + 0.58 * Math.min(1, Math.max(0, this.volume));

    // Populate caller's freqData buffer with a musically balanced mapping spanning 40 Hz – 7200 Hz
    const outLen = freqData.length;
    const maxUsefulBin = Math.min(binCount - 1, Math.ceil(7200 / hzPerBin));
    for (let i = 0; i < outLen; i += 1) {
      const frac = i / Math.max(1, outLen - 1);
      // Mild power curve gives finer resolution in the 60–1500 Hz mantra & raga vocal zone
      const srcIdx = Math.min(maxUsefulBin, Math.max(1, Math.round(Math.pow(frac, 1.38) * maxUsefulBin)));
      freqData[i] = Math.min(255, Math.round(this.fullFreqBuf[srcIdx] * volScale));
    }

    // Accurate acoustic frequency bands: Bass (20–250 Hz), Mid (250–2000 Hz), Treble (2000–8000 Hz)
    const bassStart = Math.max(1, Math.floor(20 / hzPerBin));
    const bassEnd = Math.min(binCount - 1, Math.max(bassStart + 1, Math.ceil(250 / hzPerBin)));
    const midEnd = Math.min(binCount - 1, Math.max(bassEnd + 1, Math.ceil(2000 / hzPerBin)));
    const trebleEnd = Math.min(binCount - 1, Math.max(midEnd + 1, Math.ceil(8000 / hzPerBin)));

    let bassSum = 0;
    let midSum = 0;
    let trebleSum = 0;

    for (let b = bassStart; b < bassEnd; b += 1) bassSum += (this.fullFreqBuf[b] / 255) * volScale;
    for (let b = bassEnd; b < midEnd; b += 1) midSum += (this.fullFreqBuf[b] / 255) * volScale;
    for (let b = midEnd; b < trebleEnd; b += 1) trebleSum += (this.fullFreqBuf[b] / 255) * volScale;

    // Precision 136.1 Hz Cosmic Om Harmonic Series (A - U - M triad)
    const subOm = this.sampleBandHz(this.fullFreqBuf, sampleRate, fftSize, 68.05, 18, volScale);
    const omFundRaw = this.sampleBandHz(this.fullFreqBuf, sampleRate, fftSize, 136.1, 24, volScale);
    const omFundamental = Math.min(1, omFundRaw * 0.8 + subOm * 0.32);
    const omHarmonic2 = this.sampleBandHz(this.fullFreqBuf, sampleRate, fftSize, 272.2, 32, volScale);
    const omH3 = this.sampleBandHz(this.fullFreqBuf, sampleRate, fftSize, 408.3, 38, volScale);
    const omH4 = this.sampleBandHz(this.fullFreqBuf, sampleRate, fftSize, 544.4, 42, volScale);
    const omHarmonic3 = Math.min(1, omH3 * 0.62 + omH4 * 0.45);
    const omResonance = Math.min(
      1,
      omFundamental * 0.52 + omHarmonic2 * 0.3 + omHarmonic3 * 0.24
    );

    // Dominant vocal/mantra pitch across 60 Hz – 1200 Hz
    const domStart = Math.max(1, Math.floor(60 / hzPerBin));
    const domEnd = Math.min(binCount - 1, Math.ceil(1200 / hzPerBin));
    let peakBin = Math.round(136.1 / hzPerBin);
    let peakVal = 0;
    for (let b = domStart; b <= domEnd; b += 1) {
      if (this.fullFreqBuf[b] > peakVal) {
        peakVal = this.fullFreqBuf[b];
        peakBin = b;
      }
    }
    const dominantHz = peakVal > 12 ? peakBin * hzPerBin : 136.1;

    let rmsAcc = 0;
    for (let i = 0; i < timeData.length; i += 1) {
      const centered = ((timeData[i] - 128) / 128) * volScale;
      rmsAcc += centered * centered;
    }

    return {
      bass: Math.min(1, bassSum / Math.max(1, bassEnd - bassStart)),
      mid: Math.min(1, midSum / Math.max(1, midEnd - bassEnd)),
      treble: Math.min(1, trebleSum / Math.max(1, trebleEnd - midEnd)),
      rms: Math.min(1, Math.sqrt(rmsAcc / Math.max(1, timeData.length)) * 2.4),
      active: true,
      sampleRate,
      omFundamental,
      omHarmonic2,
      omHarmonic3,
      omResonance,
      dominantHz,
    };
  }

  /** Automatically fetch `/audio/manifest.json` once so external manifest definitions stay authoritative */
  private async ensureDefaultManifestLoaded(): Promise<void> {
    if (this.manifestLoaded) return;
    if (!this.manifestPromise) {
      this.manifestPromise = (async () => {
        try {
          const res = await fetch(`${DEFAULT_MANIFEST_URL}?v=7`, {
            cache: 'no-cache',
          });
          if (!res.ok) return;
          const json = await res.json();
          this.applyManifestPayload(json, false);
          this.manifestLoaded = true;
        } catch {
          // Built-in default asset map remains active
          this.manifestLoaded = true;
        }
      })();
    }
    await this.manifestPromise;
  }

  private applyManifestPayload(
    payload: unknown,
    markAsCustom: boolean
  ): { loadedCount: number; manifestName?: string } {
    if (!payload || typeof payload !== 'object') {
      throw new Error('Manifest must be a valid JSON object.');
    }
    const obj = payload as Record<string, unknown>;
    const rawMap =
      obj.assets && typeof obj.assets === 'object'
        ? (obj.assets as Record<string, unknown>)
        : obj;

    let loadedCount = 0;
    for (const id of INSTRUMENT_IDS) {
      const entry = rawMap[id];
      if (!entry) continue;

      // Do not overwrite user-customized URLs when loading the default manifest
      if (!markAsCustom && this.assets[id].isCustom) {
        continue;
      }

      if (typeof entry === 'string' && entry.trim().length > 0) {
        this.assets[id] = {
          ...this.assets[id],
          url: entry.trim(),
          title: `${this.assets[id].title}`,
          attribution: markAsCustom ? 'Loaded from external manifest' : this.assets[id].attribution,
          isCustom: markAsCustom,
          sourceType: markAsCustom ? 'url' : 'manifest',
        };
        loadedCount += 1;
      } else if (typeof entry === 'object' && entry !== null) {
        const rec = entry as Record<string, unknown>;
        if (typeof rec.url === 'string' && rec.url.trim().length > 0) {
          this.assets[id] = {
            id,
            url: rec.url.trim(),
            title:
              typeof rec.title === 'string' && rec.title.trim().length > 0
                ? rec.title.trim()
                : this.assets[id].title,
            attribution:
              typeof rec.attribution === 'string'
                ? rec.attribution
                : markAsCustom
                  ? 'Loaded from external manifest'
                  : this.assets[id].attribution,
            baseBpm:
              typeof rec.baseBpm === 'number' && rec.baseBpm >= 48 && rec.baseBpm <= 144
                ? rec.baseBpm
                : this.assets[id].baseBpm,
            crossfadeSec:
              typeof rec.crossfadeSec === 'number' && rec.crossfadeSec >= 0.2
                ? rec.crossfadeSec
                : this.assets[id].crossfadeSec,
            isCustom: markAsCustom,
            sourceType: markAsCustom ? 'url' : 'manifest',
          };
          loadedCount += 1;
        }
      }
    }

    return {
      loadedCount,
      manifestName: typeof obj.name === 'string' ? obj.name : undefined,
    };
  }

  /**
   * Fetch an audio recording URL (trying direct fetch first, and falling back cleanly
   * through `/api/audio/proxy` when a remote CDN lacks CORS headers).
   */
  private async fetchAudioArrayBuffer(url: string): Promise<ArrayBuffer> {
    const isRemote = /^https?:\/\//i.test(url);

    if (!isRemote) {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Could not load audio asset (${res.status})`);
      }
      return res.arrayBuffer();
    }

    // Try direct CORS fetch first for lowest latency
    try {
      const direct = await fetch(url, { mode: 'cors' });
      if (direct.ok) {
        return await direct.arrayBuffer();
      }
    } catch {
      // Likely blocked by CORS — seamlessly fall back to server audio proxy
    }

    const proxied = await fetch(`/api/audio/proxy?url=${encodeURIComponent(url)}`);
    if (!proxied.ok) {
      let msg = `External audio request failed (${proxied.status})`;
      try {
        const errJson = (await proxied.json()) as { error?: string };
        if (errJson.error) msg = errJson.error;
      } catch {
        // ignore JSON parse errors
      }
      throw new Error(msg);
    }
    return proxied.arrayBuffer();
  }

  /** Decode and cache the AudioBuffer for a given instrument preset */
  private async getDecodedBuffer(
    ctx: AudioContext,
    preset: InstrumentPreset
  ): Promise<AudioBuffer> {
    const asset = this.assets[preset];
    const cacheKey = `${preset}::${asset.url}`;

    const cached = this.bufferCache.get(cacheKey);
    if (cached) return cached;

    const existingPromise = this.inFlightDecodes.get(cacheKey);
    if (existingPromise) return existingPromise;

    const decodePromise = (async () => {
      // Dedicated physically-modeled acoustic instruments (`shruti-box`, `swarmandal`)
      if (asset.url.startsWith('synth://')) {
        const synthBuf = synthesizeSacredInstrumentBuffer(ctx, preset);
        this.bufferCache.set(cacheKey, synthBuf);
        this.bufferGainCache.set(cacheKey, computeBufferLoudnessGain(synthBuf));
        return synthBuf;
      }

      let raw: ArrayBuffer;
      try {
        raw = await this.fetchAudioArrayBuffer(asset.url);
      } catch (err) {
        if (!asset.isCustom && MANTRA_CHANT_PRESETS.has(preset)) {
          try {
            raw = await this.fetchAudioArrayBuffer('/audio/instruments/om.mp3');
          } catch {
            const fallbackBuf = synthesizeSacredInstrumentBuffer(ctx, 'om');
            this.bufferCache.set(cacheKey, fallbackBuf);
            this.bufferGainCache.set(cacheKey, computeBufferLoudnessGain(fallbackBuf));
            return fallbackBuf;
          }
        } else if (!asset.isCustom) {
          // Offline-safe graceful acoustic fallback so no preset fails silently
          const fallbackBuf = synthesizeSacredInstrumentBuffer(ctx, preset);
          this.bufferCache.set(cacheKey, fallbackBuf);
          this.bufferGainCache.set(cacheKey, computeBufferLoudnessGain(fallbackBuf));
          return fallbackBuf;
        } else {
          throw err;
        }
      }
      // Slice copy because decodeAudioData detaches the ArrayBuffer
      const decoded = await ctx.decodeAudioData(raw.slice(0));
      if (decoded.duration < 0.3) {
        throw new Error('Audio recording is too short to loop.');
      }
      this.bufferCache.set(cacheKey, decoded);
      this.bufferGainCache.set(cacheKey, computeBufferLoudnessGain(decoded));
      return decoded;
    })().finally(() => {
      this.inFlightDecodes.delete(cacheKey);
    });

    this.inFlightDecodes.set(cacheKey, decodePromise);
    return decodePromise;
  }

  /** Keep authentic solo recordings at exact 1.0x (or acoustic profile pitch scale for classical variants) unless user unlocks tempo */
  private computePlaybackRate(preset: InstrumentPreset): number {
    const asset = this.assets[preset];
    const profilePitch =
      !asset.isCustom && ACOUSTIC_PROFILES[preset]?.pitchScale
        ? ACOUSTIC_PROFILES[preset].pitchScale!
        : 1.0;

    if (
      this.originalPitchLock ||
      preset === 'om' ||
      MANTRA_CHANT_PRESETS.has(preset) ||
      preset === 'tanpura' ||
      preset === 'shruti-box' ||
      preset === 'bells' ||
      preset === 'shankha'
    ) {
      return profilePitch;
    }
    const baseBpm = asset.baseBpm ?? 82;
    const rawRatio = (this.bpm / baseBpm) * profilePitch;
    return Math.max(0.76, Math.min(1.26, rawRatio));
  }

  private clearActivePlayback(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.stopTimer !== null) {
      window.clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }

    for (const voice of this.activeVoices) {
      try {
        voice.source.stop();
      } catch {
        // already stopped
      }
      try {
        voice.source.disconnect();
        voice.gain.disconnect();
      } catch {
        // ignore disconnect errors
      }
    }
    this.activeVoices = [];

    if (this.omAnchorOsc) {
      try {
        this.omAnchorOsc.stop();
        this.omAnchorOsc.disconnect();
      } catch {
        // ignore
      }
      this.omAnchorOsc = null;
    }
    if (this.omAnchorGain) {
      try {
        this.omAnchorGain.disconnect();
      } catch {
        // ignore
      }
      this.omAnchorGain = null;
    }
  }

  public isRunning(): boolean {
    return this.playing && this.ctx?.state === 'running';
  }

  public getPreset(): SoundPreset {
    return this.currentPreset;
  }

  public getBpm(): number {
    return this.bpm;
  }

  public getAssets(): Record<InstrumentPreset, ExternalAudioAsset> {
    return this.getSnapshot().assets;
  }

  /** Live BPM adjustment smoothly updates active recording tempo without cutting audio */
  public setBpm(nextBpm: number): void {
    const clamped = Math.max(48, Math.min(144, Math.round(nextBpm)));
    if (clamped === this.bpm) return;
    this.bpm = clamped;

    if (
      this.playing &&
      this.ctx &&
      this.currentPreset !== 'off' &&
      this.currentPreset !== 'om' &&
      !MANTRA_CHANT_PRESETS.has(this.currentPreset) &&
      this.currentPreset !== 'tanpura'
    ) {
      const rate = this.computePlaybackRate(this.currentPreset);
      const now = this.ctx.currentTime;
      for (const voice of this.activeVoices) {
        try {
          voice.source.playbackRate.setTargetAtTime(rate, now, 0.12);
        } catch {
          // ignore
        }
      }
    }
    this.notify();
  }

  public setVolume(nextVolume: number): void {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.ctx && this.masterGain && this.playing) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(
        Math.max(0.0001, this.volume * 0.88),
        now,
        0.1
      );
    }
    this.notify();
  }

  /**
   * Play an authentic instrument recording with seamless dual-voice crossfade looping.
   */
  public async play(preset: SoundPreset, bpmOverride?: number): Promise<boolean> {
    this.currentPreset = preset;
    if (typeof bpmOverride === 'number' && !Number.isNaN(bpmOverride)) {
      this.bpm = Math.max(48, Math.min(144, Math.round(bpmOverride)));
    }
    if (preset === 'off') {
      this.stop();
      return false;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.compressor) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
    } catch {
      return false;
    }

    if (ctx.state !== 'running') {
      return false;
    }

    this.sessionId += 1;
    const mySession = this.sessionId;
    this.clearActivePlayback();
    this.playing = true;
    this.loadingPreset = preset;
    this.lastError = null;
    this.notify();

    await this.ensureDefaultManifestLoaded();
    if (mySession !== this.sessionId || !this.playing) return false;

    let buffer: AudioBuffer;
    try {
      buffer = await this.getDecodedBuffer(ctx, preset);
    } catch (err) {
      if (mySession === this.sessionId) {
        this.loadingPreset = null;
        this.playing = false;
        this.lastError =
          err instanceof Error
            ? err.message
            : 'Unable to load the audio recording for this instrument.';
        this.notify();
      }
      return false;
    }

    if (mySession !== this.sessionId || !this.playing) return false;

    this.loadingPreset = null;
    this.lastError = null;
    this.applyAcousticProfile(preset);

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.linearRampToValueAtTime(
      Math.max(0.0001, this.volume * 0.88),
      now + 0.55
    );

    this.startCrossfadeLoop(ctx, buffer, preset, mySession);
    this.notify();
    return true;
  }

  /**
   * Seamless Dual-Voice Overlapping Crossfade Looper:
   * Overlaps the end of each authentic recording with the beginning of the next loop
   * using smooth fade-in / fade-out curves so there is never an audible gap or click.
   */
  private startCrossfadeLoop(
    ctx: AudioContext,
    buffer: AudioBuffer,
    preset: InstrumentPreset,
    mySession: number
  ): void {
    const asset = this.assets[preset];
    const cacheKey = `${preset}::${asset.url}`;
    const normGain = this.bufferGainCache.get(cacheKey) ?? 1.0;
    const desiredFade = asset.crossfadeSec ?? 2.0;
    let nextStartTime = ctx.currentTime + 0.04;
    let isFirstVoice = true;

    // Gentle 136.1 Hz Earth-Year Pranava resonance anchor when playing Om
    if (preset === 'om' && this.highPassEq) {
      const osc = ctx.createOscillator();
      const anchorGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 136.1;
      anchorGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      anchorGain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 1.4);
      osc.connect(anchorGain);
      anchorGain.connect(this.highPassEq);
      osc.start(ctx.currentTime + 0.02);
      this.omAnchorOsc = osc;
      this.omAnchorGain = anchorGain;
    }

    const scheduleVoice = () => {
      if (!this.playing || mySession !== this.sessionId || !this.ctx || !this.highPassEq) {
        return;
      }

      // If Repeat/Loop is turned off after the first pass is already playing, do not queue another pass
      if (!isFirstVoice && !this.loopEnabled) {
        return;
      }

      while (nextStartTime < ctx.currentTime + 0.75) {
        if (!isFirstVoice && !this.loopEnabled) {
          break;
        }
        const rate = this.computePlaybackRate(preset);
        const playedDur = buffer.duration / rate;
        const fadeSec = Math.min(desiredFade, Math.max(0.15, playedDur * 0.25));
        const advanceSec = Math.max(0.3, playedDur - fadeSec);

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.playbackRate.value = rate;

        const gain = ctx.createGain();
        const startT = Math.max(ctx.currentTime + 0.01, nextStartTime);
        const entryFade = isFirstVoice ? Math.min(0.35, fadeSec) : fadeSec;
        isFirstVoice = false;

        // Equal-power sine/cosine crossfade curves calibrated by per-recording RMS gain
        const fadeInCurve = new Float32Array(32);
        const fadeOutCurve = new Float32Array(32);
        for (let i = 0; i < 32; i += 1) {
          const x = i / 31;
          fadeInCurve[i] = Math.max(0.0001, Math.sin(x * Math.PI * 0.5) * normGain);
          fadeOutCurve[i] = Math.max(0.0001, Math.cos(x * Math.PI * 0.5) * normGain);
        }

        const fadeOutStart = Math.max(startT + entryFade, startT + playedDur - fadeSec);
        gain.gain.setValueAtTime(0.0001, startT);
        gain.gain.setValueCurveAtTime(fadeInCurve, startT, Math.max(0.05, entryFade));
        gain.gain.setValueAtTime(normGain, fadeOutStart);
        gain.gain.setValueCurveAtTime(
          fadeOutCurve,
          fadeOutStart,
          Math.max(0.05, startT + playedDur - fadeOutStart)
        );

        source.connect(gain);
        gain.connect(this.highPassEq);

        const voice: ActiveVoice = { source, gain };
        this.activeVoices.push(voice);

        source.onended = () => {
          const idx = this.activeVoices.indexOf(voice);
          if (idx !== -1) this.activeVoices.splice(idx, 1);
          try {
            source.disconnect();
            gain.disconnect();
          } catch {
            // ignore
          }
          // When Loop is OFF and the single pass finishes naturally, transition cleanly to paused/stopped
          if (
            !this.loopEnabled &&
            this.playing &&
            mySession === this.sessionId &&
            this.activeVoices.length === 0
          ) {
            this.playing = false;
            this.clearActivePlayback();
            this.notify();
          }
        };

        source.start(startT);
        nextStartTime = startT + advanceSec;
      }
    };

    scheduleVoice();
    this.loopTimer = window.setInterval(scheduleVoice, 150);
  }

  public stop(): void {
    this.sessionId += 1;
    this.playing = false;
    this.loadingPreset = null;

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.12);
    }

    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }

    this.stopTimer = window.setTimeout(() => {
      if (!this.playing) {
        this.clearActivePlayback();
      }
    }, 360);
    this.notify();
  }

  // ============================================================================
  // EXTERNAL ASSET MANAGEMENT API
  // ============================================================================

  /**
   * Load an external recording URL (MP3 / WAV / OGG / M4A / FLAC) for any instrument,
   * verify & decode it immediately, persist it in localStorage, and switch live if active.
   */
  public async loadExternalUrl(
    preset: InstrumentPreset,
    rawUrl: string,
    meta?: { title?: string; attribution?: string; baseBpm?: number }
  ): Promise<ExternalAudioAsset> {
    const cleanUrl = rawUrl.trim();
    if (!cleanUrl) {
      throw new Error('Please enter a valid audio file URL.');
    }

    const ctx = this.ensureContext();
    if (!ctx) {
      throw new Error('Web Audio is not available in this browser.');
    }

    // Fetch & decode first to validate the external audio asset before saving
    const rawBuf = await this.fetchAudioArrayBuffer(cleanUrl);
    const decoded = await ctx.decodeAudioData(rawBuf.slice(0));
    if (decoded.duration < 0.3) {
      throw new Error('Audio file must be at least 0.3 seconds long.');
    }

    const nextAsset: ExternalAudioAsset = {
      ...this.assets[preset],
      url: cleanUrl,
      title: meta?.title?.trim() || extractFriendlyFilename(cleanUrl, preset),
      attribution: meta?.attribution?.trim() || 'External audio recording URL',
      baseBpm: meta?.baseBpm ?? this.assets[preset].baseBpm,
      isCustom: true,
      sourceType: 'url',
    };

    this.assets[preset] = nextAsset;
    this.bufferCache.set(`${preset}::${cleanUrl}`, decoded);
    this.persistCustomAssetsToStorage();
    this.lastError = null;
    this.notify();

    if (this.playing && this.currentPreset === preset) {
      await this.play(preset);
    }

    return { ...nextAsset };
  }

  /**
   * Load a local audio recording File (MP3 / WAV / OGG / M4A / FLAC) directly into Web Audio.
   */
  public async loadLocalFile(
    preset: InstrumentPreset,
    file: File
  ): Promise<ExternalAudioAsset> {
    const ctx = this.ensureContext();
    if (!ctx) {
      throw new Error('Web Audio is not available in this browser.');
    }
    if (file.size > 30 * 1024 * 1024) {
      throw new Error('Audio file is larger than 30 MB. Please choose a smaller recording.');
    }

    const arr = await file.arrayBuffer();
    const decoded = await ctx.decodeAudioData(arr.slice(0));
    if (decoded.duration < 0.3) {
      throw new Error('Audio file must be at least 0.3 seconds long.');
    }

    const virtualKey = `local-file://${preset}/${Date.now()}/${file.name}`;
    const nextAsset: ExternalAudioAsset = {
      ...this.assets[preset],
      url: virtualKey,
      title: file.name.replace(/\.[^.]+$/, ''),
      attribution: `Local audio file (${(file.size / (1024 * 1024)).toFixed(1)} MB)`,
      isCustom: true,
      sourceType: 'file',
    };

    this.assets[preset] = nextAsset;
    this.bufferCache.set(`${preset}::${virtualKey}`, decoded);
    this.lastError = null;
    this.notify();

    if (this.playing && this.currentPreset === preset) {
      await this.play(preset);
    }

    return { ...nextAsset };
  }

  /**
   * Load an external JSON manifest URL mapping instrument presets to recording URLs.
   * Supports `{ assets: { tanpura: { url, title, ... } } }` or flat `{ tanpura: "https://..." }`.
   */
  public async loadExternalManifest(
    manifestUrl: string
  ): Promise<{ loadedCount: number; manifestName?: string }> {
    const cleanUrl = manifestUrl.trim();
    if (!cleanUrl) {
      throw new Error('Please enter a manifest JSON URL.');
    }

    let rawText: string;
    const isRemote = /^https?:\/\//i.test(cleanUrl);
    if (!isRemote) {
      const res = await fetch(cleanUrl);
      if (!res.ok) throw new Error(`Manifest request failed (${res.status})`);
      rawText = await res.text();
    } else {
      try {
        const direct = await fetch(cleanUrl, { mode: 'cors' });
        if (!direct.ok) throw new Error(`HTTP ${direct.status}`);
        rawText = await direct.text();
      } catch {
        const proxied = await fetch(
          `/api/audio/proxy?url=${encodeURIComponent(cleanUrl)}`
        );
        if (!proxied.ok) {
          throw new Error(`Could not load external manifest (${proxied.status})`);
        }
        rawText = await proxied.text();
      }
    }

    const json = JSON.parse(rawText);
    const result = this.applyManifestPayload(json, true);
    if (result.loadedCount === 0) {
      throw new Error(
        'No recognized instrument keys found in manifest (expected om, tanpura, bansuri, sitar, veena, santoor, harmonium, shehnai, violin, sarod, tabla, mridangam, bells).'
      );
    }

    this.manifestUrl = cleanUrl;
    this.persistCustomAssetsToStorage();
    this.lastError = null;
    this.notify();

    if (this.playing && this.currentPreset !== 'off') {
      await this.play(this.currentPreset);
    }

    return result;
  }

  /** Restore a single instrument to its authentic default recording */
  public async resetAsset(preset: InstrumentPreset): Promise<void> {
    this.assets[preset] = { ...DEFAULT_ASSETS[preset] };
    this.persistCustomAssetsToStorage();
    this.lastError = null;
    this.notify();

    if (this.playing && this.currentPreset === preset) {
      await this.play(preset);
    }
  }

  /** Restore all 13 instruments to the authentic built-in `/audio/manifest.json` recordings */
  public async resetAllAssets(): Promise<void> {
    this.assets = this.cloneDefaultAssets();
    this.manifestUrl = DEFAULT_MANIFEST_URL;
    this.persistCustomAssetsToStorage();
    this.lastError = null;
    this.notify();

    if (this.playing && this.currentPreset !== 'off') {
      await this.play(this.currentPreset);
    }
  }
}

function extractFriendlyFilename(url: string, fallback: string): string {
  try {
    const u = new URL(url, window.location.origin);
    const segment = decodeURIComponent(u.pathname.split('/').pop() || '');
    const cleaned = segment.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
    return cleaned || `Custom ${fallback} recording`;
  } catch {
    return `Custom ${fallback} recording`;
  }
}

export const sacredSoundEngine = new SacredSoundEngine();
