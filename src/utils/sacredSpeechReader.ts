import type { LanguageCode } from '../i18n/translations';
import { sacredSoundEngine } from '../audio/sacredSoundEngine';
import {
  lookupCachedDomTranslation,
  storeCachedDomTranslation,
} from '../components/WebpageLanguageTranslator';

export type SpeechEngineMode = 'ai-hd' | 'device';
export type SpeechVoicePersona =
  | 'soft-woman'
  | 'soft-man'
  | 'vedic-acharya'
  | 'temple-devi'
  | 'elder-guru'
  | 'bhakti-singer'
  | 'yuva-devotee'
  | 'kids';
export type SpeechRecitationStyle = 'standard' | 'sanskrit-chant';

export interface VoicePersonaOption {
  id: SpeechVoicePersona;
  label: string;
  shortLabel: string;
  indianRole: string;
  description: string;
}

export const VOICE_PERSONA_OPTIONS: VoicePersonaOption[] = [
  {
    id: 'soft-woman',
    label: 'Meera (Woman)',
    shortLabel: 'Meera',
    indianRole: 'Warm Indian Female',
    description: 'Gentle, warm, soothing Indian woman devotional voice',
  },
  {
    id: 'soft-man',
    label: 'Raghav (Man)',
    shortLabel: 'Raghav',
    indianRole: 'Calm Indian Male',
    description: 'Calm, mellow Indian male baritone for serene listening',
  },
  {
    id: 'vedic-acharya',
    label: 'Acharya (Pandit)',
    shortLabel: 'Acharya',
    indianRole: 'Vedic Sanskrit Priest',
    description: 'Deep, resonant Indian temple pandit voice for Shuddha Sanskrit mantras & shlokas',
  },
  {
    id: 'temple-devi',
    label: 'Gayatri (Devi)',
    shortLabel: 'Gayatri',
    indianRole: 'Classical Chantress',
    description: 'Luminous, crystal-clear Indian female voice ideal for Gayatri, Lalita & Devi mantras',
  },
  {
    id: 'elder-guru',
    label: 'Swamiji (Guru)',
    shortLabel: 'Swamiji',
    indianRole: 'Elder Indian Saint',
    description: 'Unhurried, compassionate elder Indian guru voice for Gita, Upanishads & wisdom',
  },
  {
    id: 'bhakti-singer',
    label: 'Ananya (Bhakti)',
    shortLabel: 'Ananya',
    indianRole: 'Lyrical Storyteller',
    description: 'Warm, expressive Indian woman narrator for Ramayana, Mahabharata & Bhajan meanings',
  },
  {
    id: 'yuva-devotee',
    label: 'Arjun (Youth)',
    shortLabel: 'Arjun',
    indianRole: 'Articulate Indian Male',
    description: 'Crisp, clear young Indian male narrator for scripture study, Vastu & Panchangam',
  },
  {
    id: 'kids',
    label: 'Bala (Kids)',
    shortLabel: 'Bala',
    indianRole: 'Indian Child Voice',
    description: 'Sweet, bright, clear Indian child voice for family listening',
  },
];

const VALID_VOICE_PERSONAS = new Set<SpeechVoicePersona>(
  VOICE_PERSONA_OPTIONS.map((v) => v.id)
);

const VOICE_STORAGE_KEY = 'onlydevotional9_voice_persona_v1';
const DEVICE_VOICE_URI_STORAGE_KEY = 'onlydevotional9_device_voice_uri_v1';

function loadSavedVoicePersona(): SpeechVoicePersona {
  if (typeof window === 'undefined') return 'soft-woman';
  try {
    const raw = window.localStorage.getItem(VOICE_STORAGE_KEY);
    if (raw && VALID_VOICE_PERSONAS.has(raw as SpeechVoicePersona)) {
      return raw as SpeechVoicePersona;
    }
  } catch {
    // ignore storage errors
  }
  return 'soft-woman';
}

function loadSavedDeviceVoiceURI(): string {
  if (typeof window === 'undefined') return 'auto';
  try {
    const raw = window.localStorage.getItem(DEVICE_VOICE_URI_STORAGE_KEY);
    if (raw && raw.trim().length > 0) return raw;
  } catch {
    // ignore storage errors
  }
  return 'auto';
}

export interface DeviceVoiceOption {
  voiceURI: string;
  name: string;
  displayName: string;
  lang: string;
  isIndian: boolean;
  localService: boolean;
}

export interface SpeechReaderSnapshot {
  isActive: boolean;
  isPlaying: boolean;
  isPaused: boolean;
  isLoading: boolean;
  sourceId: string | null;
  title: string;
  language: LanguageCode;
  recitationStyle: SpeechRecitationStyle;
  chunks: string[];
  currentIndex: number;
  engineMode: SpeechEngineMode;
  voicePersona: SpeechVoicePersona;
  rate: number;
  autoDuckMusic: boolean;
  activeVoiceLabel: string | null;
  activeLangTag: string | null;
  selectedDeviceVoiceURI: string;
  availableDeviceVoices: DeviceVoiceOption[];
  devicePhoneticFallback: boolean;
  error: string | null;
}

type SpeechListener = (snap: SpeechReaderSnapshot) => void;

/** Primary canonical BCP-47 locale with preferred regional accent per supported language */
const BCP47_BY_LANGUAGE: Record<LanguageCode, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  te: 'te-IN',
  ta: 'ta-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  mr: 'mr-IN',
  gu: 'gu-IN',
  bn: 'bn-IN',
  pa: 'pa-IN',
  or: 'or-IN',
  as: 'as-IN',
  sa: 'sa-IN',
  ur: 'ur-IN',
  ne: 'ne-NP',
  si: 'si-LK',
  id: 'id-ID',
  ms: 'ms-MY',
  th: 'th-TH',
  vi: 'vi-VN',
  tl: 'fil-PH',
  zh: 'zh-CN',
  'zh-TW': 'zh-TW',
  ja: 'ja-JP',
  ko: 'ko-KR',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  pt: 'pt-BR',
  it: 'it-IT',
  ru: 'ru-RU',
  nl: 'nl-NL',
  pl: 'pl-PL',
  uk: 'uk-UA',
  el: 'el-GR',
  sv: 'sv-SE',
  tr: 'tr-TR',
  ar: 'ar-SA',
  fa: 'fa-IR',
  he: 'he-IL',
  sw: 'sw-KE',
  am: 'am-ET',
};

/** Ordered regional accent preferences for exact-language matching */
const REGIONAL_ACCENT_PREFERENCES: Record<LanguageCode, string[]> = {
  en: ['en-in', 'en-gb', 'en-au', 'en-us'],
  hi: ['hi-in'],
  te: ['te-in'],
  ta: ['ta-in', 'ta-sg', 'ta-my', 'ta-lk'],
  kn: ['kn-in'],
  ml: ['ml-in'],
  mr: ['mr-in'],
  gu: ['gu-in'],
  bn: ['bn-in', 'bn-bd'],
  pa: ['pa-in', 'pa-pk'],
  or: ['or-in'],
  as: ['as-in'],
  sa: ['sa-in'],
  ur: ['ur-in', 'ur-pk'],
  ne: ['ne-np', 'ne-in'],
  si: ['si-lk'],
  id: ['id-id'],
  ms: ['ms-my', 'ms-sg'],
  th: ['th-th'],
  vi: ['vi-vn'],
  tl: ['fil-ph', 'tl-ph'],
  zh: ['zh-cn', 'zh-sg'],
  'zh-TW': ['zh-tw', 'zh-hk'],
  ja: ['ja-jp'],
  ko: ['ko-kr'],
  es: ['es-es', 'es-mx', 'es-us', 'es-419'],
  fr: ['fr-fr', 'fr-ca'],
  de: ['de-de', 'de-at', 'de-ch'],
  pt: ['pt-br', 'pt-pt'],
  it: ['it-it'],
  ru: ['ru-ru'],
  nl: ['nl-nl', 'nl-be'],
  pl: ['pl-pl'],
  uk: ['uk-ua'],
  el: ['el-gr'],
  sv: ['sv-se'],
  tr: ['tr-tr'],
  ar: ['ar-sa', 'ar-ae', 'ar-eg'],
  fa: ['fa-ir'],
  he: ['he-il', 'iw-il'],
  sw: ['sw-ke', 'sw-tz'],
  am: ['am-et'],
};

/** Linguistically compatible script fallbacks ONLY when the OS has zero voices for the primary language */
const COMPATIBLE_SCRIPT_FALLBACKS: Partial<Record<LanguageCode, string[]>> = {
  sa: ['hi-in', 'mr-in', 'ne-np'],
  ne: ['hi-in', 'mr-in'],
  as: ['bn-in', 'bn-bd'],
  or: ['bn-in', 'hi-in'],
  ur: ['hi-in'],
  ms: ['id-id'],
};

/** Native & English language name hints found inside OS SpeechSynthesisVoice.name strings */
const VOICE_LANGUAGE_NAME_HINTS: Record<LanguageCode, RegExp> = {
  en: /\b(english|indian english|en-in)\b/i,
  hi: /\b(hindi|हिन्दी|हिंदी)\b/i,
  te: /\b(telugu|తెలుగు)\b/i,
  ta: /\b(tamil|தமிழ்)\b/i,
  kn: /\b(kannada|ಕನ್ನಡ)\b/i,
  ml: /\b(malayalam|മലയാളം)\b/i,
  mr: /\b(marathi|मराठी)\b/i,
  gu: /\b(gujarati|ગુજરાતી)\b/i,
  bn: /\b(bengali|bangla|বাংলা)\b/i,
  pa: /\b(punjabi|panjabi|ਪੰਜਾਬੀ)\b/i,
  or: /\b(odia|oriya|ଓଡ଼ିଆ)\b/i,
  as: /\b(assamese|অসমীয়া)\b/i,
  sa: /\b(sanskrit|संस्कृत)\b/i,
  ur: /\b(urdu|اردو)\b/i,
  ne: /\b(nepali|नेपाली)\b/i,
  si: /\b(sinhala|sinhalese|සිංහල)\b/i,
  id: /\b(indonesian|bahasa indonesia)\b/i,
  ms: /\b(malay|bahasa melayu)\b/i,
  th: /\b(thai|ไทย)\b/i,
  vi: /\b(vietnamese|tiếng việt)\b/i,
  tl: /\b(filipino|tagalog)\b/i,
  zh: /\b(chinese|mandarin|普通话|中文|zh-cn)\b/i,
  'zh-TW': /\b(taiwan|traditional chinese|繁體|zh-tw|zh-hk)\b/i,
  ja: /\b(japanese|日本語)\b/i,
  ko: /\b(korean|한국어)\b/i,
  es: /\b(spanish|español)\b/i,
  fr: /\b(french|français)\b/i,
  de: /\b(german|deutsch)\b/i,
  pt: /\b(portuguese|português)\b/i,
  it: /\b(italian|italiano)\b/i,
  ru: /\b(russian|русский)\b/i,
  nl: /\b(dutch|nederlands)\b/i,
  pl: /\b(polish|polski)\b/i,
  uk: /\b(ukrainian|українська)\b/i,
  el: /\b(greek|ελληνικά)\b/i,
  sv: /\b(swedish|svenska)\b/i,
  tr: /\b(turkish|türkçe)\b/i,
  ar: /\b(arabic|العربية)\b/i,
  fa: /\b(persian|farsi|فارسی)\b/i,
  he: /\b(hebrew|עברית)\b/i,
  sw: /\b(swahili|kiswahili)\b/i,
  am: /\b(amharic|አማርኛ)\b/i,
};

interface ParsedBcp47 {
  raw: string;
  canonical: string;
  baseLang: string;
  region: string;
  langRegion: string;
}

/**
 * Normalize OS-specific SpeechSynthesis voice.lang tags (e.g. "te_IN", "hi-Deva-IN", "ur_Arab_PK", "en-in")
 * into canonical BCP-47 tags so Android, iOS, Safari, Chrome, and Edge voices match reliably.
 */
function parseBcp47Tag(rawTag: string): ParsedBcp47 {
  const cleaned = (rawTag || '').trim().replace(/_/g, '-');
  const parts = cleaned.split('-').filter(Boolean);
  const baseLang = (parts[0] || '').toLowerCase();
  let region = '';

  for (let i = 1; i < parts.length; i++) {
    const sub = parts[i];
    // 2-letter ISO-3166 region (e.g. IN, US, GB, PK, SG, BD) or 3-digit UN M.49
    if (/^[a-z]{2}$/i.test(sub) || /^\d{3}$/.test(sub)) {
      region = sub.toLowerCase();
      break;
    }
    // Skip 4-letter ISO-15924 script subtags like Deva, Telu, Taml, Arab, Guru, Latn
  }

  const canonical = region
    ? `${baseLang}-${region.toUpperCase()}`
    : baseLang || 'en-IN';
  const langRegion = region ? `${baseLang}-${region}` : baseLang;

  return {
    raw: rawTag,
    canonical,
    baseLang,
    region,
    langRegion,
  };
}

/** Extract a clean, human-friendly voice name for UI display */
function formatVoiceDisplayName(voice: SpeechSynthesisVoice): string {
  return voice.name
    .replace(/^Microsoft\s+/i, '')
    .replace(/^Google\s+/i, '')
    .replace(/\s+Online\s*\(Natural\)/i, '')
    .replace(/\s*\(Natural\)/i, '')
    .replace(/\s*-\s*.*$/, '')
    .trim()
    .slice(0, 28);
}

const TARGET_SCRIPT_REGEX: Partial<Record<LanguageCode, RegExp>> = {
  hi: /[\u0900-\u097F]/g,
  mr: /[\u0900-\u097F]/g,
  sa: /[\u0900-\u097F]/g,
  ne: /[\u0900-\u097F]/g,
  te: /[\u0C00-\u0C7F]/g,
  ta: /[\u0B80-\u0BFF]/g,
  kn: /[\u0C80-\u0CFF]/g,
  ml: /[\u0D00-\u0D7F]/g,
  gu: /[\u0A80-\u0AFF]/g,
  bn: /[\u0980-\u09FF]/g,
  as: /[\u0980-\u09FF]/g,
  pa: /[\u0A00-\u0A7F]/g,
  or: /[\u0B00-\u0B7F]/g,
  si: /[\u0D80-\u0DFF]/g,
  th: /[\u0E00-\u0E7F]/g,
  zh: /[\u4E00-\u9FFF]/g,
  'zh-TW': /[\u4E00-\u9FFF]/g,
  ja: /[\u3040-\u30FF\u4E00-\u9FFF]/g,
  ko: /[\uAC00-\uD7AF\u1100-\u11FF]/g,
  ru: /[\u0400-\u04FF]/g,
  uk: /[\u0400-\u04FF]/g,
  el: /[\u0370-\u03FF]/g,
  ur: /[\u0600-\u06FF]/g,
  ar: /[\u0600-\u06FF]/g,
  fa: /[\u0600-\u06FF]/g,
  he: /[\u0590-\u05FF]/g,
  am: /[\u1200-\u137F]/g,
};

function needsTranslationForSpeech(text: string, lang: LanguageCode): boolean {
  if (lang === 'en') return false;
  const latinMatches = text.match(/[A-Za-z]/g);
  const latinCount = latinMatches ? latinMatches.length : 0;
  if (latinCount < 10) return false;
  const nativeRegex = TARGET_SCRIPT_REGEX[lang];
  if (!nativeRegex) return false;
  const nativeMatches = text.match(nativeRegex);
  const nativeCount = nativeMatches ? nativeMatches.length : 0;
  return nativeCount < latinCount * 0.35;
}

function isPredominantlyDevanagari(text: string): boolean {
  const devaMatches = text.match(/[\u0900-\u097F]/g);
  const devaCount = devaMatches ? devaMatches.length : 0;
  const latinMatches = text.match(/[A-Za-z]/g);
  const latinCount = latinMatches ? latinMatches.length : 0;
  return devaCount >= 6 && devaCount > latinCount * 1.5;
}

/**
 * Fold IAST Sanskrit diacritics into smooth, unhyphenated phonetic Latin so browser
 * SpeechSynthesis voices never drop accented vowels or consonants.
 */
function foldIastDiacritics(input: string): string {
  return input
    .normalize('NFC')
    .replace(/ā/g, 'aa')
    .replace(/Ā/g, 'Aa')
    .replace(/ī/g, 'ee')
    .replace(/Ī/g, 'Ee')
    .replace(/ū/g, 'oo')
    .replace(/Ū/g, 'Oo')
    .replace(/ṝ|ṛ/g, 'ri')
    .replace(/Ṝ|Ṛ/g, 'Ri')
    .replace(/ḷ/g, 'li')
    .replace(/ś|ṣ/g, 'sh')
    .replace(/Ś|Ṣ/g, 'Sh')
    .replace(/ṅ|ñ|ṇ/g, 'n')
    .replace(/Ṅ|Ñ|Ṇ/g, 'N')
    .replace(/ṭ/g, 't')
    .replace(/Ṭ/g, 'T')
    .replace(/ḍ/g, 'd')
    .replace(/Ḍ/g, 'D')
    .replace(/ṃ|ṁ/g, 'm')
    .replace(/ḥ/g, 'ha')
    .replace(/Ḥ/g, 'Ha');
}

/**
 * Deterministic Devanagari -> smooth phonetic Sanskrit converter for devices that
 * lack an installed Hindi/Sanskrit OS speech engine. Preserves Sanskrit inherent 'a',
 * long vowels, visarga breath ('ha'), anusvara assimilation, and Vedic conjuncts.
 */
const DEVA_INDEPENDENT_VOWELS: Record<string, string> = {
  'अ': 'a',
  'आ': 'aa',
  'इ': 'i',
  'ई': 'ee',
  'उ': 'u',
  'ऊ': 'oo',
  'ऋ': 'ri',
  'ॠ': 'ree',
  'ऌ': 'li',
  'ए': 'ay',
  'ऐ': 'ai',
  'ओ': 'oh',
  'औ': 'au',
  'ऑ': 'o',
  'ऍ': 'e',
};

const DEVA_MATRAS: Record<string, string> = {
  'ा': 'aa',
  'ि': 'i',
  'ी': 'ee',
  'ु': 'u',
  'ू': 'oo',
  'ृ': 'ri',
  'ॄ': 'ree',
  'े': 'ay',
  'ै': 'ai',
  'ो': 'oh',
  'ौ': 'au',
  'ॉ': 'o',
  'ॅ': 'e',
};

const DEVA_CONSONANTS: Record<string, string> = {
  'क': 'k',
  'ख': 'kh',
  'ग': 'g',
  'घ': 'gh',
  'ङ': 'ng',
  'च': 'ch',
  'छ': 'chh',
  'ज': 'j',
  'झ': 'jh',
  'ञ': 'ny',
  'ट': 't',
  'ठ': 'th',
  'ड': 'd',
  'ढ': 'dh',
  'ण': 'n',
  'त': 't',
  'थ': 'th',
  'द': 'd',
  'ध': 'dh',
  'न': 'n',
  'प': 'p',
  'फ': 'ph',
  'ब': 'b',
  'भ': 'bh',
  'म': 'm',
  'य': 'y',
  'र': 'r',
  'ल': 'l',
  'ळ': 'l',
  'व': 'v',
  'श': 'sh',
  'ष': 'sh',
  'स': 's',
  'ह': 'h',
  'क़': 'q',
  'ख़': 'kh',
  'ग़': 'g',
  'ज़': 'z',
  'ड़': 'r',
  'ढ़': 'rh',
  'फ़': 'f',
};

const DEVA_LABIAL_FOLLOWERS = new Set(['प', 'फ', 'ब', 'भ', 'म', 'व']);

function transliterateDevanagariForDeviceVoice(input: string): string {
  // Pre-normalize canonical sacred forms and common Vedic conjuncts
  const prepared = input
    .replace(/ॐ/g, ' Ohm ')
    .replace(/श्री/g, 'Shree')
    .replace(/क्ष/g, 'क्श')
    .replace(/ज्ञ/g, 'ग्य')
    .replace(/॥\s*[०-९0-9]+\s*॥/g, '. ')
    .replace(/॥/g, '. ')
    .replace(/।/g, ', ')
    .replace(/[०-९]/g, (d) => String('०१२३४५६७८९'.indexOf(d)));

  let out = '';
  let lastVowelSound = 'a';

  for (let i = 0; i < prepared.length; i += 1) {
    const ch = prepared[i];
    const next = prepared[i + 1] || '';

    if (ch === '्' || ch === '़') {
      continue;
    }

    // Nukta consonant combo
    const nuktaPair = next === '़' ? ch + next : '';
    const consKey = nuktaPair && DEVA_CONSONANTS[nuktaPair] ? nuktaPair : ch;
    const consBase = DEVA_CONSONANTS[consKey];

    if (consBase) {
      if (nuktaPair && DEVA_CONSONANTS[nuktaPair]) {
        i += 1;
      }
      const afterCons = prepared[i + 1] || '';
      if (afterCons === '्') {
        // Virama suppresses inherent 'a'
        out += consBase;
        i += 1;
      } else if (DEVA_MATRAS[afterCons]) {
        const matra = DEVA_MATRAS[afterCons];
        out += consBase + matra;
        lastVowelSound = matra;
        i += 1;
      } else {
        // Sanskrit retains inherent 'a' cleanly
        out += `${consBase}a`;
        lastVowelSound = 'a';
      }
      continue;
    }

    if (DEVA_INDEPENDENT_VOWELS[ch]) {
      const v = DEVA_INDEPENDENT_VOWELS[ch];
      out += v;
      lastVowelSound = v;
      continue;
    }

    if (ch === 'ं' || ch === 'ँ') {
      const following = prepared[i + 1] || '';
      const isEndOrSpace = !following || /[\s.,!?;:।॥]/.test(following);
      out += isEndOrSpace || DEVA_LABIAL_FOLLOWERS.has(following) ? 'm' : 'n';
      continue;
    }

    if (ch === 'ः') {
      // Sanskrit visarga echoes preceding short vowel gently (namah -> namaha, durgih -> durgihi)
      const echo =
        lastVowelSound === 'i' || lastVowelSound === 'ee'
          ? 'hi'
          : lastVowelSound === 'u' || lastVowelSound === 'oo'
            ? 'hu'
            : 'ha';
      out += echo;
      continue;
    }

    if (ch === 'ऽ') {
      // Avagraha elongates preceding vowel slightly
      continue;
    }

    out += ch;
  }

  return out.replace(/\s+/g, ' ').trim();
}

/**
 * Normalize Devanagari text specifically for native Hindi / Marathi / Sanskrit OS voices
 * so `ॐ`, Sanskrit visarga (`ः`), and Vedic danda pauses (`।` / `॥`) are never dropped.
 */
function normalizeDevanagariForIndicVoice(input: string): string {
  return input
    .replace(/ॐ/g, 'ओम्')
    .replace(/॥\s*[०-९0-9]+\s*॥/g, '. ')
    .replace(/॥/g, '. ')
    .replace(/।/g, ', ')
    // Make Sanskrit visarga audible in Hindi OS voices (which otherwise drop silent 'ः')
    .replace(/([\u0900-\u097F])िः(?=\s|[.,!?;:]|$)/g, '$1िहि')
    .replace(/([\u0900-\u097F])ुः(?=\s|[.,!?;:]|$)/g, '$1ुहु')
    .replace(/([\u0900-\u097F])ः(?=\s|[.,!?;:]|$)/g, '$1ह')
    .replace(/([•·▪▸►|—–])/g, ', ')
    .replace(/[#*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Smooth, unhyphenated Indian & Sanskrit pronunciation normalizer for browser SpeechSynthesis.
 * Avoids hyphens (which cause robotic glottal pauses or letter-by-letter spelling in Chrome/Safari).
 */
const INDIAN_ENGLISH_PHONETIC_REPLACEMENTS: Array<[RegExp, string]> = [
  [/ॐ/g, 'Ohm'],
  [/\bOm\b/g, 'Ohm'],
  [/\bAum\b/gi, 'Ohm'],
  [/\bSri\b/g, 'Shree'],
  [/\bShri\b/g, 'Shree'],
  [/\bNamah\b/gi, 'Namaha'],
  [/\bNamo\b/gi, 'Namoh'],
  [/\bBhuvah\b/gi, 'Bhuvaha'],
  [/\bSvah\b/gi, 'Swaha'],
  [/\bSwaha\b/gi, 'Swaahaa'],
  [/\bBhur\b/gi, 'Bhoor'],
  [/\bBhargo\b/gi, 'Bhargoh'],
  [/\bDhiyo\b/gi, 'Dhiyoh'],
  [/\bYo\s+Nah\b/gi, 'Yoh Naha'],
  [/\bTanno\b/gi, 'Tannoh'],
  [/\bVidmahe\b/gi, 'Vidmahay'],
  [/\bDhimahi\b/gi, 'Dheemahi'],
  [/\bPrachodayat\b/gi, 'Prachodayaat'],
  [/\bVarenyam\b/gi, 'Varenyam'],
  [/\bBhagavate\b/gi, 'Bhagavatay'],
  [/\bShivaya\b/gi, 'Shivaaya'],
  [/\bVenkatesaya\b/gi, 'Venkateshaaya'],
  [/\bNarayanaya\b/gi, 'Naaraayanaaya'],
  [/\bVasudevaya\b/gi, 'Vaasudevaaya'],
  [/\bGanapataye\b/gi, 'Ganapatayay'],
  [/\bNarasimhaya\b/gi, 'Narasimhaaya'],
  [/\bKrishnaya\b/gi, 'Krishnaaya'],
  [/\bRamaya\b/gi, 'Raamaaya'],
  [/\bGovindaya\b/gi, 'Govindaaya'],
  [/\bAnjaneyam\b/gi, 'Aanjaneyam'],
  [/\bMahalakshmyai\b/gi, 'Mahaalakshmyai'],
  [/\bSaraswatyai\b/gi, 'Saraswatyai'],
  [/\bKatyayanyai\b/gi, 'Kaatyaayanyai'],
  [/\bKanyakumaryai\b/gi, 'Kanyaakumaaryai'],
  [/\bChamundayai\b/gi, 'Chaamundaayai'],
  [/\bAyyappa\b/gi, 'Ayyappaa'],
  [/\bSwamiye\b/gi, 'Swaamiyay'],
  [/\bSwami\b/gi, 'Swaamee'],
  [/\bSharanam\b/gi, 'Sharanam'],
  [/\bGayatri\b/gi, 'Gaayatree'],
  [/\bLakshmi\b/gi, 'Lakshmee'],
  [/\bSaraswati\b/gi, 'Saraswatee'],
  [/\bHanuman\b/gi, 'Hanumaan'],
  [/\bSurya\b/gi, 'Soorya'],
  [/\bYajamahe\b/gi, 'Yajaamahay'],
  [/\bUrvarukamiva\b/gi, 'Urvaarukamiva'],
  [/\bBandhanan\b/gi, 'Bandhanaan'],
  [/\bMukshiya\b/gi, 'Muksheeya'],
  [/\bMamritat\b/gi, 'Maamritaat'],
  [/\bPanchangam\b/gi, 'Panchaangam'],
  [/\bNakshatra\b/gi, 'Nakshatra'],
  [/\bVratham\b/gi, 'Vratham'],
  [/\bVastu\b/gi, 'Vaastu'],
  [/\bShloka\b/gi, 'Shloka'],
  [/\bStotram\b/gi, 'Stotram'],
  [/\bYajna\b/gi, 'Yagnya'],
  [/\bJnana\b/gi, 'Gyaana'],
  [/\bGita\b/gi, 'Geeta'],
  [/\bAarti\b/gi, 'Aartee'],
  [/\bPuja\b/gi, 'Pooja'],
  [/\bPooja\b/gi, 'Pooja'],
  [/\bRasi\b/gi, 'Raasi'],
  [/\bMala\b/gi, 'Maalaa'],
  [/\bDharma\b/gi, 'Dharma'],
  [/\bTattva\b/gi, 'Tattva'],
  [/\bSankalpa\b/gi, 'Sankalpa'],
  [/\bNaivedyam\b/gi, 'Naivedyam'],
  [/\bKalasha\b/gi, 'Kalasha'],
  [/\bShankha\b/gi, 'Shankha'],
  [/\bRudraksha\b/gi, 'Rudraaksha'],
  [/\bEkadashi\b/gi, 'Ekaadashee'],
  [/\bNavaratri\b/gi, 'Navaraatree'],
];

/** Clean display-only symbols & normalize phonetics for smooth natural speech synthesis */
function sanitizeChunkForSpeech(
  text: string,
  lang: LanguageCode,
  forDeviceVoice = false,
  usePhoneticSanskritForDeva = false
): string {
  if (forDeviceVoice && usePhoneticSanskritForDeva && /[\u0900-\u097F]/.test(text)) {
    let phonetic = transliterateDevanagariForDeviceVoice(text);
    for (const [pattern, replacement] of INDIAN_ENGLISH_PHONETIC_REPLACEMENTS) {
      phonetic = phonetic.replace(pattern, replacement);
    }
    return phonetic.replace(/\s+/g, ' ').trim();
  }

  if (forDeviceVoice && (lang === 'sa' || lang === 'hi' || lang === 'mr' || lang === 'ne') && /[\u0900-\u097F]/.test(text)) {
    return normalizeDevanagariForIndicVoice(text);
  }

  let cleaned = text
    .replace(/॥\s*[०-९0-9]+\s*॥/g, '. ')
    .replace(/॥/g, '. ')
    .replace(/।/g, ', ')
    .replace(/[•·▪▸►|]/g, ', ')
    .replace(/[—–]/g, ', ')
    .replace(/[#*_`~]/g, '');

  if (lang === 'en' || (forDeviceVoice && !/[\u0900-\u0DFF]/.test(cleaned))) {
    cleaned = foldIastDiacritics(cleaned);
    cleaned = cleaned.replace(/ॐ/g, forDeviceVoice ? 'Ohm' : 'Om');
    if (forDeviceVoice) {
      for (const [pattern, replacement] of INDIAN_ENGLISH_PHONETIC_REPLACEMENTS) {
        cleaned = cleaned.replace(pattern, replacement);
      }
    }
  }
  return cleaned.replace(/\s+/g, ' ').trim();
}

/**
 * Split Device Voice text into short natural clauses (<= 160 chars) so Chrome/Edge
 * SpeechSynthesis never hits its 15-second silent cut-off bug.
 */
function splitForDeviceSpeech(text: string, maxLen = 155): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const clauses = clean.split(/(?<=[.!?।॥,;:])\s+/);
  const out: string[] = [];
  let buf = '';

  const flush = () => {
    if (buf.trim()) {
      out.push(buf.trim());
      buf = '';
    }
  };

  for (const rawClause of clauses) {
    const clause = rawClause.trim();
    if (!clause) continue;
    if (buf && buf.length + clause.length + 1 > maxLen) {
      flush();
    }
    if (clause.length > maxLen) {
      flush();
      const words = clause.split(/\s+/);
      for (const word of words) {
        if (buf && buf.length + word.length + 1 > maxLen) {
          flush();
        }
        buf = buf ? `${buf} ${word}` : word;
      }
      flush();
    } else {
      buf = buf ? `${buf} ${clause}` : clause;
    }
  }
  flush();
  return out.length > 0 ? out : [clean];
}

/** Split long devotional text, Sanskrit shlokas, or remedy guides into smooth readable chunks */
function splitIntoChunks(
  rawText: string,
  maxLen = 400,
  preserveStanzas = false
): string[] {
  const normalized = rawText
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .trim();
  if (!normalized) return [];

  // For Sanskrit shlokas/mantras, keep each stanza (separated by blank lines) together as a natural musical unit
  const rawUnits = preserveStanzas
    ? normalized
        .split(/\n{2,}/)
        .map((u) => u.replace(/\n+/g, ' ').trim())
        .filter((u) => u.length > 0)
    : normalized
        .split(/\n{2,}|\n/)
        .map((p) => p.trim())
        .filter((p) => p.length > 0);

  const chunks: string[] = [];
  let buffer = '';

  const flush = () => {
    if (buffer.trim()) {
      chunks.push(buffer.trim());
      buffer = '';
    }
  };

  for (const unit of rawUnits) {
    if (preserveStanzas && unit.length <= maxLen) {
      flush();
      chunks.push(unit);
      continue;
    }

    if (unit.length <= maxLen) {
      if (buffer && buffer.length + unit.length + 2 > maxLen) {
        flush();
      }
      buffer = buffer ? `${buffer}. ${unit}` : unit;
      if (buffer.length >= maxLen * 0.72) {
        flush();
      }
    } else {
      flush();
      // Split very long passages by sentence punctuation (including Devanagari dandas । and ॥)
      const sentences = unit.split(/(?<=[.!?।॥])\s+/);
      for (const s of sentences) {
        const piece = s.trim();
        if (!piece) continue;
        if (buffer && buffer.length + piece.length + 1 > maxLen) {
          flush();
        }
        if (piece.length > maxLen) {
          for (let i = 0; i < piece.length; i += maxLen) {
            chunks.push(piece.slice(i, i + maxLen).trim());
          }
        } else {
          buffer = buffer ? `${buffer} ${piece}` : piece;
        }
      }
      flush();
    }
  }
  flush();
  return chunks.slice(0, 60);
}

class SacredSpeechReader {
  private listeners = new Set<SpeechListener>();
  private sessionId = 0;

  private isActive = false;
  private isPlaying = false;
  private isPaused = false;
  private isLoading = false;
  private sourceId: string | null = null;
  private title = '';
  private language: LanguageCode = 'en';
  private recitationStyle: SpeechRecitationStyle = 'standard';
  private chunks: string[] = [];
  private currentIndex = 0;
  private engineMode: SpeechEngineMode = 'ai-hd';
  private voicePersona: SpeechVoicePersona = loadSavedVoicePersona();
  private selectedDeviceVoiceURI: string = loadSavedDeviceVoiceURI();
  private devicePhoneticFallback = false;
  private rate = 1.0;
  private autoDuckMusic = true;
  private activeVoiceLabel: string | null = null;
  private activeLangTag: string | null = null;
  private error: string | null = null;

  private currentAudio: HTMLAudioElement | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private deviceKeepAliveTimer: number | null = null;
  private cachedDeviceVoices: SpeechSynthesisVoice[] = [];
  private audioUrlCache = new Map<string, string>();
  private inFlightTts = new Map<string, Promise<string>>();
  private savedMusicVolume: number | null = null;
  private aiTtsCooldownUntil = 0;

  constructor() {
    // Pre-warm browser SpeechSynthesis voice list immediately so voices are ready on first tap
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const refreshVoices = () => {
        try {
          const list = window.speechSynthesis.getVoices();
          if (list.length > 0) {
            this.cachedDeviceVoices = list;
            if (this.isActive) {
              this.notify();
            }
          }
        } catch {
          // ignore browser speechSynthesis init errors
        }
      };
      refreshVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
    }
  }

  private getFormattedDeviceVoices(): DeviceVoiceOption[] {
    const noveltyRegex =
      /\b(zarvox|bells|boing|bubbles|cellos|trinoids|whisper|albert|bad news|bahh|good news|jester|organ|superstar|wobble|ralph|fred|junior|kathy|espeak|festival|mbrola)\b/i;

    const mapped = this.cachedDeviceVoices
      .filter((v) => v && v.voiceURI && !noveltyRegex.test(v.name || ''))
      .map((v) => {
        const parsed = parseBcp47Tag(v.lang);
        const isIndian =
          parsed.region === 'in' ||
          ['hi', 'sa', 'te', 'ta', 'kn', 'ml', 'mr', 'gu', 'bn', 'pa', 'or', 'as', 'ur'].includes(
            parsed.baseLang
          );
        return {
          voiceURI: v.voiceURI,
          name: v.name,
          displayName: formatVoiceDisplayName(v) || v.name,
          lang: parsed.canonical,
          isIndian,
          localService: v.localService,
        };
      });

    // Sort Indian & active-language voices to the top for instant discovery
    const activeTargetBase = parseBcp47Tag(BCP47_BY_LANGUAGE[this.language] || 'en-IN').baseLang;
    return mapped.sort((a, b) => {
      const aMatch = parseBcp47Tag(a.lang).baseLang === activeTargetBase ? 1 : 0;
      const bMatch = parseBcp47Tag(b.lang).baseLang === activeTargetBase ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      if (a.isIndian !== b.isIndian) return a.isIndian ? -1 : 1;
      return a.displayName.localeCompare(b.displayName);
    });
  }

  public subscribe(listener: SpeechListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getSnapshot(): SpeechReaderSnapshot {
    return {
      isActive: this.isActive,
      isPlaying: this.isPlaying,
      isPaused: this.isPaused,
      isLoading: this.isLoading,
      sourceId: this.sourceId,
      title: this.title,
      language: this.language,
      recitationStyle: this.recitationStyle,
      chunks: this.chunks,
      currentIndex: this.currentIndex,
      engineMode: this.engineMode,
      voicePersona: this.voicePersona,
      rate: this.rate,
      autoDuckMusic: this.autoDuckMusic,
      activeVoiceLabel: this.activeVoiceLabel,
      activeLangTag: this.activeLangTag,
      selectedDeviceVoiceURI: this.selectedDeviceVoiceURI,
      availableDeviceVoices: this.getFormattedDeviceVoices(),
      devicePhoneticFallback: this.devicePhoneticFallback,
      error: this.error,
    };
  }

  private notify(): void {
    const snap = this.getSnapshot();
    for (const fn of this.listeners) {
      try {
        fn(snap);
      } catch {
        // isolate subscriber errors
      }
    }
  }

  private duckMusicIfNeeded(): void {
    if (!this.autoDuckMusic) return;
    const snap = sacredSoundEngine.getSnapshot();
    if (snap.isPlaying && this.savedMusicVolume === null && snap.volume > 0.16) {
      this.savedMusicVolume = snap.volume;
      sacredSoundEngine.setVolume(Math.max(0.12, snap.volume * 0.28));
    }
  }

  private restoreMusicVolume(): void {
    if (this.savedMusicVolume !== null) {
      const target = this.savedMusicVolume;
      this.savedMusicVolume = null;
      sacredSoundEngine.setVolume(target);
    }
  }

  private clearDeviceKeepAlive(): void {
    if (this.deviceKeepAliveTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.deviceKeepAliveTimer);
      this.deviceKeepAliveTimer = null;
    }
  }

  private stopCurrentOutput(): void {
    this.clearDeviceKeepAlive();
    if (this.currentAudio) {
      try {
        this.currentAudio.onended = null;
        this.currentAudio.onerror = null;
        this.currentAudio.pause();
        this.currentAudio.src = '';
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }
    if (this.currentUtterance) {
      try {
        this.currentUtterance.onstart = null;
        this.currentUtterance.onend = null;
        this.currentUtterance.onerror = null;
      } catch {
        // ignore
      }
      this.currentUtterance = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // ignore
      }
    }
  }

  private async fetchAiTtsUrl(
    text: string,
    lang: LanguageCode,
    voice: SpeechVoicePersona,
    style: SpeechRecitationStyle
  ): Promise<string> {
    const key = `${lang}::${voice}::${style}::${text}`;
    const cached = this.audioUrlCache.get(key);
    if (cached) return cached;

    const existing = this.inFlightTts.get(key);
    if (existing) return existing;

    const promise = (async () => {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          language: lang,
          voiceName: voice,
          recitationStyle: style,
        }),
      });
      if (!res.ok) {
        if (res.status === 429) {
          this.aiTtsCooldownUntil = Date.now() + 10 * 60 * 1000;
        }
        let msg = `TTS unavailable (${res.status})`;
        try {
          const j = (await res.json()) as { error?: string };
          if (j.error) msg = j.error;
        } catch {
          // ignore
        }
        throw new Error(msg);
      }
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      if (this.audioUrlCache.size > 48) {
        const firstKey = this.audioUrlCache.keys().next().value;
        if (firstKey) {
          const oldUrl = this.audioUrlCache.get(firstKey);
          if (oldUrl) URL.revokeObjectURL(oldUrl);
          this.audioUrlCache.delete(firstKey);
        }
      }
      this.audioUrlCache.set(key, objUrl);
      return objUrl;
    })().finally(() => {
      this.inFlightTts.delete(key);
    });

    this.inFlightTts.set(key, promise);
    return promise;
  }

  private async ensureVoicesLoaded(): Promise<SpeechSynthesisVoice[]> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    const live = window.speechSynthesis.getVoices();
    if (live.length > 0) {
      this.cachedDeviceVoices = live;
      return live;
    }
    if (this.cachedDeviceVoices.length > 0) {
      return this.cachedDeviceVoices;
    }

    return new Promise<SpeechSynthesisVoice[]>((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        window.speechSynthesis.removeEventListener?.('voiceschanged', done);
        const loaded = window.speechSynthesis.getVoices();
        if (loaded.length > 0) {
          this.cachedDeviceVoices = loaded;
        }
        resolve(loaded);
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', done);
      window.setTimeout(done, 600);
    });
  }

  private async resolveSpokenTextForLanguage(
    rawText: string,
    lang: LanguageCode,
    style: SpeechRecitationStyle
  ): Promise<{ spokenText: string; effectiveLang: LanguageCode; effectiveStyle: SpeechRecitationStyle }> {
    const trimmed = rawText.trim();
    if (!trimmed) {
      return { spokenText: trimmed, effectiveLang: lang, effectiveStyle: style };
    }

    // If English is selected but the chunk itself is pure Devanagari Sanskrit, speak it accurately as Sanskrit
    if (lang === 'en' && isPredominantlyDevanagari(trimmed)) {
      return {
        spokenText: trimmed,
        effectiveLang: 'sa',
        effectiveStyle: 'sanskrit-chant',
      };
    }

    if (lang === 'en' || style === 'sanskrit-chant' || !needsTranslationForSpeech(trimmed, lang)) {
      return { spokenText: trimmed, effectiveLang: lang, effectiveStyle: style };
    }

    // 1. Instant lookup in shared webpage translation cache
    const cachedHit = lookupCachedDomTranslation(lang, trimmed);
    if (cachedHit && !needsTranslationForSpeech(cachedHit, lang)) {
      return { spokenText: cachedHit, effectiveLang: lang, effectiveStyle: style };
    }

    // 2. Fast on-demand translation via /api/translate-strings so BOTH AI HD and Device voices speak the exact selected language!
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      try {
        const res = await fetch('/api/translate-strings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            targetLanguage: lang,
            strings: [trimmed],
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as { translations?: Record<string, string> };
          const translated = data.translations?.[trimmed]?.trim();
          if (translated && translated.length >= 2) {
            storeCachedDomTranslation(lang, trimmed, translated);
            return { spokenText: translated, effectiveLang: lang, effectiveStyle: style };
          }
        }
      } catch {
        // Fall through to original text if offline or momentarily unavailable
      }
    }

    return { spokenText: trimmed, effectiveLang: lang, effectiveStyle: style };
  }

  /**
   * Select the highest-fidelity browser SpeechSynthesisVoice matching:
   * 1. Exact selected language & preferred regional accent (e.g. te-IN, hi-IN, ta-IN, en-IN, bn-IN, ur-IN)
   * 2. Same base language in alternate regional accents (e.g. ta-SG, bn-BD, en-GB)
   * 3. Voice persona alignment (soft-woman, soft-man, kids) strictly within the matched language pool
   * 4. Compatible script fallback ONLY when zero voices exist for the selected language (e.g. sa -> hi-IN)
   * Never forces a mismatched English voice onto Indic/Urdu text — returns `voice: null` with canonical BCP-47 `lang`
   * so the OS speech synthesizer can invoke its native language engine directly.
   */
  private resolveDeviceVoice(
    voices: SpeechSynthesisVoice[],
    lang: LanguageCode,
    persona: SpeechVoicePersona
  ): { voice: SpeechSynthesisVoice | null; bcp47Lang: string; matchTier: 'exact-region' | 'same-lang' | 'script-fallback' | 'os-default' } {
    const primaryBcp47 = BCP47_BY_LANGUAGE[lang];
    const preferredRegions = REGIONAL_ACCENT_PREFERENCES[lang] ?? [primaryBcp47.toLowerCase()];
    const targetBase = parseBcp47Tag(primaryBcp47).baseLang;
    const langNameHint = VOICE_LANGUAGE_NAME_HINTS[lang];

    if (!voices.length) {
      return {
        voice: null,
        bcp47Lang: lang === 'sa' ? 'hi-IN' : primaryBcp47,
        matchTier: 'os-default',
      };
    }

    // Comprehensive Indian & global voice gender/persona name classifiers (Microsoft Neural, Google, Apple, Android)
    const maleRegex =
      /\b(male|man|rishi|hemant|prabhat|madhur|valluvar|mohan|gagan|midhun|manohar|niranjan|bashkar|pradeep|sukant|priyom|salman|asad|anbu|surya|kumar|ravi|aarav|arjun|vikram|kiran|gurpreet|harpreet|david|daniel|alex|george|mark|james|guy|andrew|ryan|brian|christopher|eric|roger|steffan|thomas|oliver|william|liam)\b/i;
    const femaleRegex =
      /\b(female|woman|swara|kalpana|lekha|ananya|aditi|kajal|neerja|heera|veena|isha|sangeeta|shruti|chitra|vani|geeta|pallavi|venba|kani|saranya|sapna|sobhana|aarohi|dhwani|tanishaa|nabanita|piya|subhasini|yashica|gul|uzma|vaani|kavya|meera|divya|priya|raveena|samantha|zira|karen|aria|jenny|ava|sonia|libby|emma|olivia|michelle|natasha|clara|moira|tessa|fiona|victoria|susan|hazel|catherine|martha)\b/i;
    const dedicatedKidsRegex =
      /\b(child|kid|kids|girl|boy|toddler|ana|maisie|childlike)\b/i;
    const brightYouthFemaleRegex =
      /\b(ana|maisie|swara|shruti|pallavi|sapna|aarohi|dhwani|tanishaa|neerja|veena|samantha|aria|jenny|vaani|priya|ananya)\b/i;
    const highQualityRegex = /\b(natural|neural|online|google|enhanced|premium|siri)\b/i;
    const roboticPenaltyRegex =
      /\b(espeak|compact|festival|mbrola|eloquence|zarvox|bells|boing|bubbles|cellos|trinoids|whisper|albert|bad news|bahh|good news|jester|organ|superstar|wobble|ralph|fred|junior|kathy)\b/i;

    const scorePersonaAndQuality = (v: SpeechSynthesisVoice): number => {
      const name = v.name || '';
      let score = 0;

      // Engine quality
      if (highQualityRegex.test(name)) score += 45;
      if (/natural|neural|enhanced|premium/i.test(name)) score += 28;
      if (roboticPenaltyRegex.test(name)) score -= 300;
      if (!v.localService && /google|microsoft|online/i.test(name)) score += 14;

      const isMale = maleRegex.test(name);
      const isFemale = femaleRegex.test(name);
      const isKid = dedicatedKidsRegex.test(name);

      const prefersMale =
        persona === 'soft-man' ||
        persona === 'vedic-acharya' ||
        persona === 'elder-guru' ||
        persona === 'yuva-devotee';

      if (prefersMale) {
        if (isMale) score += 120;
        else if (isFemale || isKid) score -= 90;
        else score += 10;
        // Differentiate Indian male voices when multiple exist on the OS
        if (persona === 'vedic-acharya' && /\b(madhur|rishi|hemant|prabhat|valluvar)\b/i.test(name)) {
          score += 24;
        } else if (persona === 'elder-guru' && /\b(rishi|hemant|mohan|manohar|niranjan)\b/i.test(name)) {
          score += 22;
        } else if (persona === 'yuva-devotee' && /\b(prabhat|aarav|arjun|gagan|midhun|kiran)\b/i.test(name)) {
          score += 22;
        }
      } else if (persona === 'kids') {
        if (isKid) score += 150;
        else if (brightYouthFemaleRegex.test(name)) score += 95;
        else if (isFemale) score += 80;
        else if (isMale) score -= 120;
        else score += 25;
      } else {
        // soft-woman | temple-devi | bhakti-singer
        if (isFemale && !isKid) score += 120;
        else if (isKid) score += 40;
        else if (isMale) score -= 110;
        else score += 20;
        // Differentiate Indian female voices when multiple exist on the OS
        if (persona === 'temple-devi' && /\b(swara|shruti|veena|pallavi|vani|dhwani)\b/i.test(name)) {
          score += 24;
        } else if (persona === 'bhakti-singer' && /\b(neerja|ananya|aditi|kavya|sapna|aarohi)\b/i.test(name)) {
          score += 22;
        }
      }

      return score;
    };

    const pickBestScored = (
      pool: Array<{ voice: SpeechSynthesisVoice; parsed: ParsedBcp47; regionBonus: number }>
    ): { voice: SpeechSynthesisVoice; parsed: ParsedBcp47 } => {
      let best = pool[0];
      let bestScore = -Infinity;
      for (const item of pool) {
        const total = item.regionBonus + scorePersonaAndQuality(item.voice);
        if (total > bestScore) {
          bestScore = total;
          best = item;
        }
      }
      return { voice: best.voice, parsed: best.parsed };
    };

    const parsedVoices = voices.map((voice) => ({
      voice,
      parsed: parseBcp47Tag(voice.lang),
    }));

    // Tier 1: Exact language + preferred regional accent (e.g. te-IN, hi-IN, ta-IN, en-IN, bn-IN, ur-IN)
    const exactRegionMatches: Array<{
      voice: SpeechSynthesisVoice;
      parsed: ParsedBcp47;
      regionBonus: number;
    }> = [];

    for (const entry of parsedVoices) {
      const idx = preferredRegions.indexOf(entry.parsed.langRegion);
      if (idx !== -1) {
        // Primary regional accent gets highest bonus (e.g. en-IN over en-GB/en-US, bn-IN over bn-BD, ta-IN over ta-SG)
        const regionBonus = (preferredRegions.length - idx) * 200;
        exactRegionMatches.push({ ...entry, regionBonus });
      }
    }

    if (exactRegionMatches.length > 0) {
      const primaryRegionPool = exactRegionMatches.filter(
        (m) => m.parsed.langRegion === preferredRegions[0]
      );
      const chosen =
        primaryRegionPool.length > 0
          ? pickBestScored(primaryRegionPool)
          : pickBestScored(exactRegionMatches);
      return {
        voice: chosen.voice,
        bcp47Lang: chosen.parsed.canonical,
        matchTier: 'exact-region',
      };
    }

    // Tier 2: Same base language with any other region OR explicit language name in voice.name
    const sameLangMatches = parsedVoices
      .filter(
        (entry) =>
          entry.parsed.baseLang === targetBase ||
          (lang !== 'en' && langNameHint.test(entry.voice.name || ''))
      )
      .map((entry) => ({
        ...entry,
        regionBonus: entry.parsed.region === 'in' ? 150 : 60,
      }));

    if (sameLangMatches.length > 0) {
      const chosen = pickBestScored(sameLangMatches);
      return {
        voice: chosen.voice,
        bcp47Lang:
          chosen.parsed.baseLang === targetBase
            ? chosen.parsed.canonical
            : primaryBcp47,
        matchTier: 'same-lang',
      };
    }

    // Tier 3: Linguistically compatible script fallback (ONLY for sa -> hi-IN/mr-IN, as -> bn-IN, or -> bn-IN/hi-IN, ur -> hi-IN)
    const fallbacks = COMPATIBLE_SCRIPT_FALLBACKS[lang] ?? [];
    for (const fbTag of fallbacks) {
      const fbParsed = parseBcp47Tag(fbTag);
      const fbMatches = parsedVoices
        .filter(
          (entry) =>
            entry.parsed.langRegion === fbParsed.langRegion ||
            entry.parsed.baseLang === fbParsed.baseLang
        )
        .map((entry) => ({
          ...entry,
          regionBonus: entry.parsed.langRegion === fbParsed.langRegion ? 120 : 50,
        }));
      if (fbMatches.length > 0) {
        const chosen = pickBestScored(fbMatches);
        return {
          voice: chosen.voice,
          bcp47Lang: chosen.parsed.canonical,
          matchTier: 'script-fallback',
        };
      }
    }

    // Tier 4: No compatible browser voice found
    return {
      voice: null,
      bcp47Lang: lang === 'sa' ? 'hi-IN' : primaryBcp47,
      matchTier: 'os-default',
    };
  }

  private async speakChunkWithDevice(
    text: string,
    effectiveLang: LanguageCode,
    effectiveStyle: SpeechRecitationStyle,
    mySession: number,
    onDone: () => void
  ): Promise<void> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.error = 'Speech synthesis is not supported in this browser.';
      this.isPlaying = false;
      this.isLoading = false;
      this.restoreMusicVolume();
      this.notify();
      return;
    }

    try {
      const voices = await this.ensureVoicesLoaded();
      if (mySession !== this.sessionId) return;

      // Cancel any prior speech cleanly with a 45ms settle pause to avoid Chrome's cancel->speak drop race
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
        await new Promise((resolve) => window.setTimeout(resolve, 45));
        if (mySession !== this.sessionId) return;
      }

      const hasDevanagari = /[\u0900-\u097F]/.test(text);
      const manualVoice =
        this.selectedDeviceVoiceURI !== 'auto'
          ? voices.find((v) => v.voiceURI === this.selectedDeviceVoiceURI) || null
          : null;

      let resolved = this.resolveDeviceVoice(voices, effectiveLang, this.voicePersona);
      let usePhoneticDevaFallback = false;

      if (manualVoice) {
        const manualParsed = parseBcp47Tag(manualVoice.lang);
        const manualSupportsDeva = ['sa', 'hi', 'mr', 'ne'].includes(manualParsed.baseLang);
        if (hasDevanagari && !manualSupportsDeva) {
          usePhoneticDevaFallback = true;
        }
        resolved = {
          voice: manualVoice,
          bcp47Lang: manualParsed.canonical,
          matchTier: 'exact-region',
        };
      } else if (
        hasDevanagari &&
        (effectiveLang === 'sa' || effectiveLang === 'hi' || effectiveLang === 'mr' || effectiveLang === 'ne') &&
        resolved.matchTier === 'os-default'
      ) {
        // OS has zero Hindi/Sanskrit/Marathi voices installed -> convert Devanagari to smooth phonetic Sanskrit
        // and speak with the sharpest en-IN / English voice so playback is never silent or garbled!
        usePhoneticDevaFallback = true;
        resolved = this.resolveDeviceVoice(voices, 'en', this.voicePersona);
      }

      this.devicePhoneticFallback = usePhoneticDevaFallback;

      const spokenText = sanitizeChunkForSpeech(
        text,
        effectiveLang,
        true,
        usePhoneticDevaFallback
      );
      const subClauses = splitForDeviceSpeech(spokenText || text, 155);
      if (subClauses.length === 0) {
        onDone();
        return;
      }

      // Natural, distortion-free rate & pitch curves tuned for neural/OS voices
      const baseRate =
        effectiveStyle === 'sanskrit-chant'
          ? Math.max(0.74, this.rate * 0.85)
          : this.rate;

      const isDedicatedChildVoice = Boolean(
        resolved.voice && /\b(child|kid|kids|girl|boy|ana|maisie)\b/i.test(resolved.voice.name)
      );

      let targetRate = baseRate;
      let targetPitch = 1.0;

      switch (this.voicePersona) {
        case 'kids':
          targetRate = Math.max(0.78, Math.min(1.22, baseRate * 0.96));
          targetPitch = isDedicatedChildVoice ? 1.05 : 1.16;
          break;
        case 'vedic-acharya':
          targetRate = Math.max(0.72, Math.min(1.14, baseRate * 0.88));
          targetPitch = 0.91;
          break;
        case 'elder-guru':
          targetRate = Math.max(0.72, Math.min(1.14, baseRate * 0.86));
          targetPitch = 0.93;
          break;
        case 'soft-man':
          targetRate = Math.max(0.76, Math.min(1.24, baseRate * 0.95));
          targetPitch = 0.95;
          break;
        case 'yuva-devotee':
          targetRate = Math.max(0.8, Math.min(1.3, baseRate * 1.01));
          targetPitch = 0.99;
          break;
        case 'temple-devi':
          targetRate = Math.max(0.74, Math.min(1.2, baseRate * 0.91));
          targetPitch = 1.06;
          break;
        case 'bhakti-singer':
          targetRate = Math.max(0.76, Math.min(1.24, baseRate * 0.96));
          targetPitch = 1.04;
          break;
        case 'soft-woman':
        default:
          targetRate = Math.max(0.76, Math.min(1.24, baseRate * 0.96));
          targetPitch = 1.02;
          break;
      }

      this.activeLangTag = resolved.bcp47Lang;
      this.activeVoiceLabel = resolved.voice
        ? formatVoiceDisplayName(resolved.voice)
        : `Device (${resolved.bcp47Lang})`;
      this.isLoading = false;
      this.isPlaying = true;
      this.isPaused = false;
      this.notify();

      // Chrome desktop keep-alive guard prevents 15s speech freeze without interfering with user pause
      this.clearDeviceKeepAlive();
      this.deviceKeepAliveTimer = window.setInterval(() => {
        if (mySession !== this.sessionId || this.isPaused) return;
        try {
          if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
        } catch {
          // ignore
        }
      }, 9000);

      for (let i = 0; i < subClauses.length; i += 1) {
        if (mySession !== this.sessionId) {
          this.clearDeviceKeepAlive();
          return;
        }
        const clause = subClauses[i];
        const status = await new Promise<'ok' | 'canceled' | 'error'>((resolve) => {
          const utter = new SpeechSynthesisUtterance(clause);
          utter.lang = resolved.bcp47Lang;
          if (resolved.voice) {
            utter.voice = resolved.voice;
          }
          utter.rate = targetRate;
          utter.pitch = targetPitch;
          utter.volume = 1.0;

          this.currentUtterance = utter;

          utter.onstart = () => {
            if (mySession !== this.sessionId) return;
            this.isLoading = false;
            this.isPlaying = true;
            this.isPaused = false;
            this.notify();
          };
          utter.onend = () => {
            if (this.currentUtterance === utter) {
              this.currentUtterance = null;
            }
            resolve('ok');
          };
          utter.onerror = (event) => {
            if (this.currentUtterance === utter) {
              this.currentUtterance = null;
            }
            const errCode = (event as SpeechSynthesisErrorEvent | undefined)?.error;
            if (errCode === 'interrupted' || errCode === 'canceled') {
              resolve('canceled');
            } else {
              resolve('error');
            }
          };

          window.speechSynthesis.speak(utter);
        });

        if (mySession !== this.sessionId || status === 'canceled') {
          this.clearDeviceKeepAlive();
          return;
        }
        if (status === 'error') {
          this.clearDeviceKeepAlive();
          this.isLoading = false;
          this.isPlaying = false;
          this.restoreMusicVolume();
          this.notify();
          return;
        }
      }

      this.clearDeviceKeepAlive();
      if (mySession === this.sessionId) {
        onDone();
      }
    } catch {
      this.clearDeviceKeepAlive();
      this.currentUtterance = null;
      this.isLoading = false;
      this.isPlaying = false;
      this.restoreMusicVolume();
      this.notify();
    }
  }

  private async playChunkAt(index: number, mySession: number): Promise<void> {
    if (mySession !== this.sessionId) return;
    if (index < 0 || index >= this.chunks.length) {
      this.isPlaying = false;
      this.isPaused = false;
      this.isLoading = false;
      this.restoreMusicVolume();
      this.notify();
      return;
    }

    this.stopCurrentOutput();
    this.currentIndex = index;
    this.isPaused = false;
    this.error = null;
    const rawChunk = this.chunks[index];

    const advanceNext = () => {
      if (mySession !== this.sessionId) return;
      if (index + 1 < this.chunks.length) {
        void this.playChunkAt(index + 1, mySession);
      } else {
        this.isPlaying = false;
        this.isPaused = false;
        this.isLoading = false;
        this.restoreMusicVolume();
        this.notify();
      }
    };

    this.duckMusicIfNeeded();
    this.isLoading = true;
    this.isPlaying = true;
    this.notify();

    // Ensure the spoken text accurately matches the selected language BEFORE speaking with either AI HD or Device voice!
    const { spokenText, effectiveLang, effectiveStyle } =
      await this.resolveSpokenTextForLanguage(rawChunk, this.language, this.recitationStyle);
    if (mySession !== this.sessionId) return;

    if (
      this.engineMode === 'device' ||
      Date.now() < this.aiTtsCooldownUntil ||
      (typeof navigator !== 'undefined' && !navigator.onLine)
    ) {
      await this.speakChunkWithDevice(
        spokenText,
        effectiveLang,
        effectiveStyle,
        mySession,
        advanceNext
      );
      return;
    }

    // HD AI Voice mode via Gemini 3.8 TTS with automatic seamless fallback to Device Voice
    try {
      const objUrl = await this.fetchAiTtsUrl(
        spokenText,
        effectiveLang,
        this.voicePersona,
        effectiveStyle
      );
      if (mySession !== this.sessionId) return;

      const audio = new Audio(objUrl);
      if (this.voicePersona === 'kids') {
        // Natural acoustic child vocal-tract scaling (+15% F0 & formants with zero metallic artifacts)
        const pitchAudio = audio as HTMLAudioElement & {
          preservesPitch?: boolean;
          mozPreservesPitch?: boolean;
          webkitPreservesPitch?: boolean;
        };
        pitchAudio.preservesPitch = false;
        pitchAudio.mozPreservesPitch = false;
        pitchAudio.webkitPreservesPitch = false;
        audio.playbackRate = Math.min(1.55, Math.max(0.85, this.rate * 1.15));
      } else {
        audio.playbackRate = this.rate;
      }
      this.currentAudio = audio;

      audio.onended = () => {
        if (mySession !== this.sessionId) return;
        advanceNext();
      };
      audio.onerror = () => {
        if (mySession !== this.sessionId) return;
        void this.speakChunkWithDevice(
          spokenText,
          effectiveLang,
          effectiveStyle,
          mySession,
          advanceNext
        );
      };

      await audio.play();
      if (mySession !== this.sessionId) {
        audio.pause();
        return;
      }
      this.devicePhoneticFallback = false;
      this.activeLangTag = BCP47_BY_LANGUAGE[effectiveLang];
      this.activeVoiceLabel =
        VOICE_PERSONA_OPTIONS.find((v) => v.id === this.voicePersona)?.label ?? 'AI HD';
      this.isLoading = false;
      this.isPlaying = true;
      this.isPaused = false;
      this.notify();
    } catch {
      if (mySession !== this.sessionId) return;
      await this.speakChunkWithDevice(
        spokenText,
        effectiveLang,
        effectiveStyle,
        mySession,
        advanceNext
      );
    }
  }

  public readText(params: {
    sourceId: string;
    title: string;
    text: string;
    language: LanguageCode;
    recitationStyle?: SpeechRecitationStyle;
  }): void {
    const inferredStyle: SpeechRecitationStyle =
      params.recitationStyle ??
      (params.language === 'sa' ? 'sanskrit-chant' : 'standard');
    const preserveStanzas =
      inferredStyle === 'sanskrit-chant' || /[।॥]/.test(params.text);

    const pieces = splitIntoChunks(params.text, 400, preserveStanzas);
    if (pieces.length === 0) return;

    this.sessionId += 1;
    const mySession = this.sessionId;
    this.stopCurrentOutput();

    this.isActive = true;
    this.sourceId = params.sourceId;
    this.title = params.title;
    this.language = params.language;
    this.recitationStyle = inferredStyle;
    this.chunks = pieces;
    this.currentIndex = 0;
    this.error = null;
    this.notify();

    void this.playChunkAt(0, mySession);
  }

  public togglePause(): void {
    if (!this.isActive) return;

    if (this.currentAudio) {
      if (this.isPaused) {
        this.duckMusicIfNeeded();
        void this.currentAudio.play();
        this.isPaused = false;
        this.isPlaying = true;
      } else {
        this.currentAudio.pause();
        this.isPaused = true;
        this.isPlaying = false;
        this.restoreMusicVolume();
      }
      this.notify();
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (this.isPaused) {
        this.duckMusicIfNeeded();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
          this.isPaused = false;
          this.isPlaying = true;
        } else {
          // Some Chrome/Android builds clear paused queues; seamlessly replay active chunk
          this.sessionId += 1;
          void this.playChunkAt(
            this.currentIndex < this.chunks.length ? this.currentIndex : 0,
            this.sessionId
          );
          return;
        }
      } else if (this.isPlaying) {
        window.speechSynthesis.pause();
        this.isPaused = true;
        this.isPlaying = false;
        this.restoreMusicVolume();
      } else {
        // Replay from current chunk if finished
        this.sessionId += 1;
        void this.playChunkAt(
          this.currentIndex < this.chunks.length ? this.currentIndex : 0,
          this.sessionId
        );
      }
      this.notify();
    }
  }

  public stepChunk(delta: -1 | 1): void {
    if (!this.isActive || this.chunks.length === 0) return;
    const nextIdx = Math.max(0, Math.min(this.chunks.length - 1, this.currentIndex + delta));
    this.sessionId += 1;
    void this.playChunkAt(nextIdx, this.sessionId);
  }

  public setRate(nextRate: number): void {
    const clamped = Math.max(0.7, Math.min(1.4, nextRate));
    this.rate = clamped;
    if (this.currentAudio) {
      this.currentAudio.playbackRate =
        this.voicePersona === 'kids'
          ? Math.min(1.55, Math.max(0.85, clamped * 1.15))
          : clamped;
    } else if (this.isPlaying && this.engineMode === 'device') {
      // Restart active chunk at new speed for Web Speech API
      this.sessionId += 1;
      void this.playChunkAt(this.currentIndex, this.sessionId);
    }
    this.notify();
  }

  public setEngineMode(mode: SpeechEngineMode): void {
    if (mode === 'ai-hd') {
      this.aiTtsCooldownUntil = 0;
    }
    if (this.engineMode === mode) return;
    this.engineMode = mode;
    if (this.isActive && (this.isPlaying || this.isLoading)) {
      this.sessionId += 1;
      void this.playChunkAt(this.currentIndex, this.sessionId);
    }
    this.notify();
  }

  public setVoicePersona(voice: SpeechVoicePersona): void {
    if (this.voicePersona === voice) return;
    this.voicePersona = voice;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(VOICE_STORAGE_KEY, voice);
      } catch {
        // ignore storage errors
      }
    }
    if (this.isActive && (this.isPlaying || this.isLoading)) {
      this.sessionId += 1;
      void this.playChunkAt(this.currentIndex, this.sessionId);
    }
    this.notify();
  }

  public setRecitationStyle(style: SpeechRecitationStyle): void {
    if (this.recitationStyle === style) return;
    this.recitationStyle = style;
    if (this.isActive && (this.isPlaying || this.isLoading)) {
      this.sessionId += 1;
      void this.playChunkAt(this.currentIndex, this.sessionId);
    }
    this.notify();
  }

  public setAutoDuckMusic(enabled: boolean): void {
    this.autoDuckMusic = enabled;
    if (!enabled) {
      this.restoreMusicVolume();
    } else if (this.isPlaying) {
      this.duckMusicIfNeeded();
    }
    this.notify();
  }

  public syncLanguage(nextLanguage: LanguageCode): void {
    if (this.language === nextLanguage) return;
    // Keep explicit Sanskrit shloka recitation in Sanskrit unless user starts a new reading
    if (this.recitationStyle === 'sanskrit-chant' && this.language === 'sa') return;
    this.language = nextLanguage;
    if (this.isActive && (this.isPlaying || this.isLoading)) {
      this.sessionId += 1;
      void this.playChunkAt(this.currentIndex, this.sessionId);
    } else if (this.isActive) {
      this.notify();
    }
  }

  public setSelectedDeviceVoiceURI(voiceURI: string): void {
    const next = voiceURI || 'auto';
    if (this.selectedDeviceVoiceURI === next) return;
    this.selectedDeviceVoiceURI = next;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(DEVICE_VOICE_URI_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
    }
    if (this.isActive && (this.isPlaying || this.isLoading) && this.engineMode === 'device') {
      this.sessionId += 1;
      void this.playChunkAt(this.currentIndex, this.sessionId);
    }
    this.notify();
  }

  public testDeviceVoice(): void {
    const prevMode = this.engineMode;
    if (prevMode !== 'device') {
      this.engineMode = 'device';
    }
    this.readText({
      sourceId: 'device-voice-sample-test',
      title: 'Device Voice Pronunciation Check',
      text:
        this.language === 'sa' || this.recitationStyle === 'sanskrit-chant'
          ? 'ॐ नमः शिवाय ॥ ॐ नमो नारायणाय ॥'
          : 'Om Namah Shivaya. Om Namo Venkatesaya. May peace and devotion bless your day.',
      language: this.language === 'sa' ? 'sa' : this.language,
      recitationStyle: this.recitationStyle,
    });
  }

  public stop(): void {
    this.sessionId += 1;
    this.stopCurrentOutput();
    this.isActive = false;
    this.isPlaying = false;
    this.isPaused = false;
    this.isLoading = false;
    this.sourceId = null;
    this.activeVoiceLabel = null;
    this.activeLangTag = null;
    this.devicePhoneticFallback = false;
    this.error = null;
    this.restoreMusicVolume();
    this.notify();
  }
}

export const sacredSpeechReader = new SacredSpeechReader();
