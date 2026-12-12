import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const isProduction = process.env.NODE_ENV === 'production';

const SUPPORTED_LANGUAGES: Record<string, { name: string; nativeScript: string }> = {
  // Classical & Indian Languages (14)
  en: { name: 'English', nativeScript: 'Latin / English' },
  hi: { name: 'Hindi', nativeScript: 'Devanagari (हिन्दी)' },
  te: { name: 'Telugu', nativeScript: 'Telugu (తెలుగు)' },
  ta: { name: 'Tamil', nativeScript: 'Tamil (தமிழ்)' },
  kn: { name: 'Kannada', nativeScript: 'Kannada (ಕನ್ನಡ)' },
  ml: { name: 'Malayalam', nativeScript: 'Malayalam (മലയാളം)' },
  mr: { name: 'Marathi', nativeScript: 'Devanagari Marathi (मराठी)' },
  gu: { name: 'Gujarati', nativeScript: 'Gujarati (ગુજરાતી)' },
  bn: { name: 'Bengali', nativeScript: 'Bengali (বাংলা)' },
  pa: { name: 'Punjabi', nativeScript: 'Gurmukhi (ਪੰਜਾਬੀ)' },
  or: { name: 'Odia', nativeScript: 'Odia (ଓଡ଼ିଆ)' },
  as: { name: 'Assamese', nativeScript: 'Assamese (অসমীয়া)' },
  sa: { name: 'Sanskrit', nativeScript: 'Devanagari Sanskrit (संस्कृतम्)' },
  ur: { name: 'Urdu', nativeScript: 'Urdu Perso-Arabic (اردو)' },
  // South & Southeast Asia (7)
  ne: { name: 'Nepali', nativeScript: 'Devanagari Nepali (नेपाली)' },
  si: { name: 'Sinhala', nativeScript: 'Sinhala (සිංහල)' },
  id: { name: 'Indonesian', nativeScript: 'Bahasa Indonesia' },
  ms: { name: 'Malay', nativeScript: 'Bahasa Melayu' },
  th: { name: 'Thai', nativeScript: 'Thai (ไทย)' },
  vi: { name: 'Vietnamese', nativeScript: 'Vietnamese (Tiếng Việt)' },
  tl: { name: 'Filipino', nativeScript: 'Filipino / Tagalog' },
  // East Asia (4)
  zh: { name: 'Chinese (Simplified)', nativeScript: 'Simplified Chinese (简体中文)' },
  'zh-TW': { name: 'Chinese (Traditional)', nativeScript: 'Traditional Chinese (繁體中文)' },
  ja: { name: 'Japanese', nativeScript: 'Japanese (日本語)' },
  ko: { name: 'Korean', nativeScript: 'Korean (한국어)' },
  // Europe & Americas (12)
  es: { name: 'Spanish', nativeScript: 'Spanish (Español)' },
  fr: { name: 'French', nativeScript: 'French (Français)' },
  de: { name: 'German', nativeScript: 'German (Deutsch)' },
  pt: { name: 'Portuguese', nativeScript: 'Portuguese (Português)' },
  it: { name: 'Italian', nativeScript: 'Italian (Italiano)' },
  ru: { name: 'Russian', nativeScript: 'Cyrillic Russian (Русский)' },
  nl: { name: 'Dutch', nativeScript: 'Dutch (Nederlands)' },
  pl: { name: 'Polish', nativeScript: 'Polish (Polski)' },
  uk: { name: 'Ukrainian', nativeScript: 'Cyrillic Ukrainian (Українська)' },
  el: { name: 'Greek', nativeScript: 'Greek (Ελληνικά)' },
  sv: { name: 'Swedish', nativeScript: 'Swedish (Svenska)' },
  tr: { name: 'Turkish', nativeScript: 'Turkish (Türkçe)' },
  // Middle East & Africa (5)
  ar: { name: 'Arabic', nativeScript: 'Arabic (العربية)' },
  fa: { name: 'Persian', nativeScript: 'Persian / Farsi (فارسی)' },
  he: { name: 'Hebrew', nativeScript: 'Hebrew (עברית)' },
  sw: { name: 'Swahili', nativeScript: 'Swahili (Kiswahili)' },
  am: { name: 'Amharic', nativeScript: 'Ethiopic Amharic (አማርኛ)' },
};

const LANGUAGE_TRANSLATION_RULES: Record<string, string> = {
  hi: 'Write natural, respectful Shuddha Hindi in pure Devanagari script. Translate English UI words and devotional prose completely (avoid English loanwords when authentic Hindi exists). Render Sanātana Dharma terms accurately (वेद, उपनिषद्, पुराण, शास्त्र, श्लोक, भजन, धर्म, मोक्ष).',
  te: 'Write fluent, idiomatic, respectful Telugu (శుద్ధ తెలుగు) in pure Telugu script with natural Ajanta grammar and polite verb endings. Translate English phrases completely into natural Telugu rather than transliterating English sentences. Render Sanātana Dharma terms authentically (వేదాలు, ఉపనిషత్తులు, పురాణాలు, శాస్త్రాలు, శ్లోకాలు, భజనలు, భగవద్గీత, ధర్మం, మోక్షం).',
  ta: 'Write pure, natural, devotional Tamil (செந்தமிழ் / இயல்பான தமிழ்) in pure Tamil script. Translate English concepts cleanly into idiomatic Tamil. Render Sanātana Dharma terms faithfully (வேதங்கள், உபநிஷத்துகள், புராணங்கள், சாஸ்திரங்கள், ஸ்லோகங்கள், பஜனைகள், பகவத் கீதை, தர்மம், மோட்சம்).',
  kn: 'Write natural, literary Kannada (ಶುದ್ಧ ಕನ್ನಡ) in pure Kannada script with graceful grammar. Translate English phrases completely rather than leaving English words untranslated. Render Sanātana Dharma terms accurately (ವೇದಗಳು, ಉಪನಿಷತ್ತುಗಳು, ಪುರಾಣಗಳು, ಶಾಸ್ತ್ರಗಳು, ಶ್ಲೋಕಗಳು, ಭಜನೆಗಳು, ಭಗವದ್ಗೀತೆ, ಧರ್ಮ, ಮೋಕ್ಷ).',
  ml: 'Write natural, refined Malayalam (ശുദ്ധ മലയാളം) in pure Malayalam script with accurate sandhi and grammar. Translate all English prose cleanly. Render Sanātana Dharma terms faithfully (വേദങ്ങൾ, ഉപനിഷത്തുകൾ, പുരാണങ്ങൾ, ശാസ്ത്രങ്ങൾ, ശ്ലോകങ്ങൾ, ഭജനകൾ, ഭഗവദ്ഗീത, ധർമ്മം, മോക്ഷം).',
  mr: 'Write natural, authentic Marathi (शुद्ध मराठी) in pure Devanagari script using proper Marathi grammar and retroflex ळ where natural. Render Sanātana Dharma terms accurately (वेद, उपनिषदे, पुराणे, शास्त्रे, श्लोक, भजने, भगवद्गीता, धर्म, मोक्ष).',
  gu: 'Write natural, warm Gujarati (શુદ્ધ ગુજરાતી) in pure Gujarati script. Translate all English UI labels and narratives completely. Render Sanātana Dharma terms accurately (વેદ, ઉપનિષદ, પુરાણ, શાસ્ત્ર, શ્લોક, ભજન, ભગવદ્ગીતા, ધર્મ, મોક્ષ).',
  bn: 'Write refined, lyrical Bengali (শুদ্ধ বাংলা) in pure Bengali script. Translate all English phrases cleanly and naturally. Render Sanātana Dharma terms accurately (বেদ, উপনিষদ, পুরাণ, শাস্ত্র, শ্লোক, ভজন, ভগবদ্গীতা, ধর্ম, মোক্ষ).',
  pa: 'Write natural, respectful Punjabi in pure Gurmukhi script (ਪੰਜਾਬੀ). Translate all English phrases cleanly into authentic Punjabi. Render Sanātana Dharma terms faithfully (ਵੇਦ, ਉਪਨਿਸ਼ਦ, ਪੁਰਾਣ, ਸ਼ਾਸਤਰ, ਸ਼ਲੋਕ, ਭਜਨ, ਭਗਵਦ ਗੀਤਾ, ਧਰਮ, ਮੋਕਸ਼).',
  or: 'Write natural, literary Odia (ଶୁଦ୍ଧ ଓଡ଼ିଆ) in pure Odia script. Translate all English text completely and reverently. Render Sanātana Dharma terms accurately (ବେଦ, ଉପନିଷଦ, ପୁରାଣ, ଶାସ୍ତ୍ର, ଶ୍ଲୋକ, ଭଜନ, ଭଗବଦ୍ଗୀତା, ଧର୍ମ, ମୋକ୍ଷ).',
  as: 'Write natural, authentic Assamese (শুদ্ধ অসমীয়া) in pure Assamese script (using Assamese ৰ and ৱ properly). Render Sanātana Dharma terms accurately (বেদ, উপনিষদ, পুৰাণ, শাস্ত্ৰ, শ্লোক, ভজন, ভগৱদ্গীতা, ধৰ্ম, মোক্ষ).',
  sa: 'Write clear, grammatically accurate classical Sanskrit (सरल-शुद्ध-संस्कृतम्) in pure Devanagari script with proper vibhakti, visarga, and natural compounds.',
  ur: 'Write graceful, natural Urdu (اردو) in pure Urdu Perso-Arabic script with respectful spiritual tone. Translate all English phrases cleanly while rendering Sanātana Dharma names faithfully.',
  ne: 'Write natural, reverent Nepali (नेपाली) in pure Devanagari script, preserving Sanātana Dharma terminology authentically (वेद, उपनिषद्, पुराण, भजन, धर्म, मोक्ष).',
  si: 'Write natural, respectful Sinhala (සිංහල) in pure Sinhala script, translating all English prose fluently while keeping sacred Sanskrit and temple names faithful.',
  id: 'Write warm, natural Bahasa Indonesia, translating all English text clearly while preserving revered Nusantara & Sanātana Dharma terms (Bhagavad Gita, Weda, Dharma, Puja, Mantra).',
  ms: 'Write natural, respectful Bahasa Melayu, translating all English text fluently while preserving sacred Sanātana Dharma and temple names accurately.',
  th: 'Write graceful, natural Thai (ไทย) in pure Thai script, using respectful spiritual phrasing and accurate Thai renderings of Vedic and temple names.',
  vi: 'Write natural, respectful Vietnamese (Tiếng Việt) with complete diacritics, translating all English prose fluently while keeping sacred Sanskrit terms clear.',
  tl: 'Write warm, natural Filipino / Tagalog, translating all English labels and prose fluently while preserving revered Sanātana Dharma terms.',
  zh: 'Write refined, natural Simplified Chinese (简体中文), translating all English prose completely and rendering sacred terms respectfully (吠陀, 奥义书, 薄伽梵歌, 巴赞, 达摩).',
  'zh-TW': 'Write refined, natural Traditional Chinese (繁體中文), translating all English prose completely and rendering sacred terms respectfully (吠陀, 奧義書, 薄伽梵歌, 達摩).',
  ja: 'Write polite, serene natural Japanese (日本語, です・ます / literary devotional tone), translating all English prose cleanly and rendering Vedic terms accurately (ヴェーダ, バガヴァッド・ギーター, バジャン, ダルマ).',
  ko: 'Write polite, serene natural Korean (한국어), translating all English prose completely and rendering sacred terms accurately (베다, 바가바드 기타, 바잔, 다르마).',
  es: 'Write warm, eloquent Spanish (Español) with proper accents, translating all English UI and devotional prose naturally while preserving sacred Sanskrit terms (Bhagavad Gita, Vedas, Bhajans, Dharma).',
  fr: 'Write refined, graceful French (Français) with proper diacritics, translating all English text completely while keeping revered Sanskrit terms authentic.',
  de: 'Write clear, respectful German (Deutsch), translating all English text completely while keeping classical Sanskrit & Sanātana Dharma terms authentic.',
  pt: 'Write warm, natural Portuguese (Português) with accurate accents, translating all English text completely while preserving sacred Sanātana Dharma terminology.',
  it: 'Write graceful, natural Italian (Italiano), translating all English text completely while preserving sacred Sanātana Dharma terms authentically.',
  ru: 'Write natural, literary Russian (Русский) in Cyrillic script, translating all English text completely and rendering sacred terms faithfully (Веды, Бхагавад-гита, Бхаджаны, Дхарма).',
  nl: 'Write clear, natural Dutch (Nederlands), translating all English text completely while keeping sacred Sanskrit names faithful.',
  pl: 'Write natural, respectful Polish (Polski) with proper diacritics, translating all English text completely.',
  uk: 'Write natural, literary Ukrainian (Українська) in Cyrillic script, translating all English text completely.',
  el: 'Write natural, refined Greek (Ελληνικά) in Greek script, translating all English text completely.',
  sv: 'Write natural, serene Swedish (Svenska), translating all English text completely.',
  tr: 'Write natural, respectful Turkish (Türkçe) with proper diacritics, translating all English text completely.',
  ar: 'Write eloquent, respectful Modern Standard Arabic (العربية) in pure Arabic script, translating all English text completely while rendering Sanātana Dharma terms faithfully.',
  fa: 'Write graceful, poetic Persian (فارسی) in pure Persian script, translating all English text completely while preserving sacred spiritual names accurately.',
  he: 'Write natural, respectful Hebrew (עברית) in Hebrew script, translating all English text completely while preserving sacred Sanātana Dharma names faithfully.',
  sw: 'Write warm, natural Swahili (Kiswahili), translating all English text completely while preserving revered Sanātana Dharma terms.',
  am: 'Write natural, respectful Amharic (አማርኛ) in Ethiopic script, translating all English text completely while rendering sacred terms faithfully.',
};

interface TranslatedBhajanPayload {
  title: string;
  subtitle: string;
  lyricsInTargetScript: string;
  meaning: string;
}

interface TranslatedPageItem {
  id: string;
  title: string;
  subtitle: string;
  openingVerse: string;
}

const translationCache = new Map<string, TranslatedBhajanPayload>();
const pageTranslationCache = new Map<string, Record<string, TranslatedPageItem>>();
const musicMetaCache = new Map<string, Record<string, unknown>>();

const VALID_INSTRUMENT_IDS = [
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
  'santoor',
  'violin',
  'sarod',
  'esraj',
  'surbahar',
  'swarmandal',
  'mandolin',
  'tabla',
  'mridangam',
  'pakhawaj',
  'ghatam',
  'manjira',
  'dholak',
  'khol',
  'thavil',
  'kanjira',
  'morsing',
];

const transcriptCache = new Map<string, Record<string, unknown>>();

const PRIMARY_TEXT_MODEL = 'gemini-4-hydrogen';
const FALLBACK_TEXT_MODEL = 'gemini-3.1-flash-lite';

// Track temporary per-model cooldown when a model hits 429 / RESOURCE_EXHAUSTED or transient 503 overload
const modelQuotaCooldownUntil = new Map<string, number>();
const modelOverloadCooldownUntil = new Map<string, number>();

function isQuotaExhaustedError(error: unknown): boolean {
  const text = error instanceof Error ? error.message : String(error ?? '');
  return /\b429\b|RESOURCE_EXHAUSTED|exceeded your current quota|QuotaFailure/i.test(text);
}

function isTransientGeminiError(error: unknown): boolean {
  const text = error instanceof Error ? error.message : String(error ?? '');
  return /\b(503|429|500|502|504)\b|UNAVAILABLE|RESOURCE_EXHAUSTED|DEADLINE_EXCEEDED|TIMED_OUT|timed out|high demand|overloaded|temporarily|ECONNRESET|fetch failed/i.test(
    text
  );
}

function getHttpStatusForError(error: unknown): number {
  if (isQuotaExhaustedError(error)) return 429;
  const text = error instanceof Error ? error.message : String(error ?? '');
  if (/\b(503|504)\b|UNAVAILABLE|DEADLINE_EXCEEDED|TIMED_OUT|timed out|overloaded|high demand/i.test(text)) {
    return 503;
  }
  return 500;
}

function recordModelQuotaCooldown(model: string, error: unknown): void {
  const text = error instanceof Error ? error.message : String(error ?? '');
  // Cap cooldown to 10 minutes so recovery happens promptly if user switches key or quota resets
  const isDailyLimit = /PerDay|requests per day/i.test(text);
  const cooldownMs = isDailyLimit ? 10 * 60 * 1000 : 60 * 1000;
  modelQuotaCooldownUntil.set(model, Date.now() + cooldownMs);
}

function recordModelOverloadCooldown(model: string): void {
  // Brief 35s cooldown so overloaded/slow models immediately fail over to the healthy model
  modelOverloadCooldownUntil.set(model, Date.now() + 35 * 1000);
}

function isModelInCooldown(model: string): boolean {
  const until = modelQuotaCooldownUntil.get(model);
  if (!until) return false;
  if (Date.now() >= until) {
    modelQuotaCooldownUntil.delete(model);
    return false;
  }
  return true;
}

function isModelOverloaded(model: string): boolean {
  const until = modelOverloadCooldownUntil.get(model);
  if (!until) return false;
  if (Date.now() >= until) {
    modelOverloadCooldownUntil.delete(model);
    return false;
  }
  return true;
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${Math.round(timeoutMs / 1000)}s (DEADLINE_EXCEEDED).`));
    }, timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function extractCleanJson(rawText: string): string {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenced && fenced[1]) {
    return fenced[1].trim();
  }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

function formatApiError(error: unknown, fallbackMessage: string): string {
  if (isQuotaExhaustedError(error)) {
    return 'The free-tier AI quota is temporarily reached. Please try again shortly, or select a billing-enabled API key in Settings > Secrets for higher quota.';
  }
  if (!(error instanceof Error)) return fallbackMessage;
  const raw = error.message || '';
  try {
    const parsed = JSON.parse(raw);
    const nested = parsed?.error?.message || parsed?.message;
    if (typeof nested === 'string' && nested.trim().length > 0) {
      if (/high demand|overloaded|UNAVAILABLE/i.test(nested)) {
        return 'The AI service is momentarily busy. Please try again in a few seconds.';
      }
      return nested.trim();
    }
  } catch {
    // not JSON
  }
  if (/high demand|503|UNAVAILABLE|DEADLINE_EXCEEDED|timed out/i.test(raw)) {
    return 'The AI service is momentarily busy. Please try again in a few seconds.';
  }
  return raw.trim() || fallbackMessage;
}

async function generateContentWithFallback(
  ai: GoogleGenAI,
  contents: string,
  baseConfig: {
    responseMimeType?: string;
    responseSchema?: Record<string, unknown>;
  } = {},
  options: { preferLite?: boolean; timeoutMs?: number; maxAttempts?: number } = {}
) {
  const orderedModels: Array<{
    model: string;
    thinkingLevel: ThinkingLevel;
  }> = options.preferLite
    ? [
        { model: FALLBACK_TEXT_MODEL, thinkingLevel: ThinkingLevel.MINIMAL },
        { model: PRIMARY_TEXT_MODEL, thinkingLevel: ThinkingLevel.LOW },
      ]
    : [
        { model: PRIMARY_TEXT_MODEL, thinkingLevel: ThinkingLevel.LOW },
        { model: FALLBACK_TEXT_MODEL, thinkingLevel: ThinkingLevel.MINIMAL },
      ];

  // Prioritize models that are neither in quota cooldown nor recently overloaded
  const healthy = orderedModels.filter(
    (m) => !isModelInCooldown(m.model) && !isModelOverloaded(m.model)
  );
  const overloadedOnly = orderedModels.filter(
    (m) => !isModelInCooldown(m.model) && isModelOverloaded(m.model)
  );
  const availableModels =
    healthy.length + overloadedOnly.length > 0
      ? [...healthy, ...overloadedOnly]
      : [orderedModels[0]];

  // Build smart attempts across available models with brief backoff
  const maxAttempts = options.maxAttempts ?? 3;
  const rawPlan =
    availableModels.length > 1
      ? [availableModels[0], availableModels[1], availableModels[0]]
      : [availableModels[0], availableModels[0]];
  const attemptPlan = rawPlan.slice(0, Math.max(1, maxAttempts));

  const perAttemptTimeoutMs = options.timeoutMs ?? 55000;
  const backoffDelaysMs = [0, 400, 1000];

  let lastError: unknown = null;
  for (let i = 0; i < attemptPlan.length; i++) {
    const attempt = attemptPlan[i];
    if (isModelInCooldown(attempt.model) && i > 0) {
      continue;
    }
    const delay = backoffDelaysMs[Math.min(i, backoffDelaysMs.length - 1)];
    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    try {
      const controller = new AbortController();
      const timeoutTimer = setTimeout(() => {
        controller.abort();
      }, perAttemptTimeoutMs);

      try {
        const config = {
          ...baseConfig,
          abortSignal: controller.signal,
          thinkingConfig: { thinkingLevel: attempt.thinkingLevel },
        };

        const response = await withTimeout(
          ai.models.generateContent({
            model: attempt.model,
            contents,
            config,
          }),
          perAttemptTimeoutMs,
          attempt.model
        );
        if ((response.text ?? '').trim().length > 0) {
          modelQuotaCooldownUntil.delete(attempt.model);
          modelOverloadCooldownUntil.delete(attempt.model);
          return response;
        }
        lastError = new Error(`Empty response from ${attempt.model}.`);
      } finally {
        clearTimeout(timeoutTimer);
      }
    } catch (err) {
      const normalizedErr =
        err instanceof Error && err.name === 'AbortError'
          ? new Error(
              `${attempt.model} timed out after ${Math.round(perAttemptTimeoutMs / 1000)}s (DEADLINE_EXCEEDED).`
            )
          : err;
      lastError = normalizedErr;
      if (isQuotaExhaustedError(normalizedErr)) {
        recordModelQuotaCooldown(attempt.model, normalizedErr);
        continue;
      }
      if (isTransientGeminiError(normalizedErr)) {
        recordModelOverloadCooldown(attempt.model);
        continue;
      }
      // Non-transient error (e.g. 400 invalid argument / 403 invalid key): try other model once, then throw
      if (i >= availableModels.length - 1) {
        throw normalizedErr;
      }
    }
  }
  throw lastError ?? new Error('AI service did not return a response.');
}

let sharedAiClient: GoogleGenAI | null = null;
let sharedTtsClient: GoogleGenAI | null = null;

function getGeminiClient(apiVersion?: string): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  if (!apiVersion) {
    if (!sharedAiClient) {
      sharedAiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return sharedAiClient;
  }
  if (apiVersion === 'v1beta') {
    if (!sharedTtsClient) {
      sharedTtsClient = new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return sharedTtsClient;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function runWithConcurrency<T>(
  items: T[],
  limit: number,
  worker: (item: T, index: number) => Promise<void>
): Promise<void> {
  if (items.length === 0) return;
  let nextIndex = 0;
  const workerCount = Math.min(Math.max(1, limit), items.length);
  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (nextIndex < items.length) {
        const currentIndex = nextIndex++;
        await worker(items[currentIndex], currentIndex);
      }
    })
  );
}

// Global semaphore so simultaneous page/DOM/section translation requests never stampede Gemini upstream
const MAX_CONCURRENT_TRANSLATIONS = 3;
let activeTranslationCalls = 0;
const translationWaitQueue: Array<() => void> = [];

async function withTranslationSlot<T>(task: () => Promise<T>): Promise<T> {
  if (activeTranslationCalls >= MAX_CONCURRENT_TRANSLATIONS) {
    await new Promise<void>((resolve) => {
      translationWaitQueue.push(resolve);
    });
  }
  activeTranslationCalls += 1;
  try {
    return await task();
  } finally {
    activeTranslationCalls = Math.max(0, activeTranslationCalls - 1);
    const next = translationWaitQueue.shift();
    if (next) next();
  }
}

const TARGET_SCRIPT_REGEX: Record<string, RegExp> = {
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

function needsTranslationToTargetLang(text: string, langKey: string): boolean {
  if (langKey === 'en') return false;
  const latinMatches = text.match(/[A-Za-z]/g);
  const latinCount = latinMatches ? latinMatches.length : 0;
  if (latinCount < 10) return false;
  const nativeRegex = TARGET_SCRIPT_REGEX[langKey];
  if (!nativeRegex) {
    // Latin-script worldwide language (es, fr, de, pt, etc.): translate if text looks like English prose
    return /\b(the|and|with|for|from|this|that|your|sacred|temple|bhajan|lord|peace|prayer)\b/i.test(
      text
    );
  }
  const nativeMatches = text.match(nativeRegex);
  const nativeCount = nativeMatches ? nativeMatches.length : 0;
  // If text has substantial English/Latin letters and little/no native script of the selected language
  return nativeCount < latinCount * 0.35;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '150kb' }));

  // 1. Indian Languages & English Bhajan Translation Route
  app.post('/api/translate', async (req, res) => {
    try {
      const {
        bhajanId,
        targetLanguage,
        title,
        subtitle,
        lyricsOriginal,
        lyricsTransliteration,
        meaning,
      } = req.body ?? {};

      if (
        typeof targetLanguage !== 'string' ||
        !SUPPORTED_LANGUAGES[targetLanguage]
      ) {
        return res.status(400).json({ error: 'Unsupported target language.' });
      }

      if (
        typeof title !== 'string' ||
        typeof lyricsTransliteration !== 'string' ||
        title.trim().length === 0 ||
        lyricsTransliteration.trim().length === 0
      ) {
        return res.status(400).json({ error: 'Missing required bhajan content.' });
      }

      const safeId =
        typeof bhajanId === 'string' && bhajanId.length <= 128
          ? bhajanId
          : title.slice(0, 64);
      const cacheKey = `${safeId}::${targetLanguage}::${lyricsTransliteration.length}`;

      const cached = translationCache.get(cacheKey);
      if (cached) {
        return res.json(cached);
      }

      const langInfo = SUPPORTED_LANGUAGES[targetLanguage];
      const ai = getGeminiClient();

      const prompt = [
        `Target Language: ${langInfo.name} (${langInfo.nativeScript})`,
        '',
        'You are translating and script-rendering a sacred Sanātana Dharma devotional bhajan / stotra / song for devotees.',
        'Instructions:',
        `1. "title": Render the bhajan title naturally in ${langInfo.name} (${langInfo.nativeScript}).`,
        `2. "subtitle": Translate the subtitle gracefully into ${langInfo.name}.`,
        `3. "lyricsInTargetScript": Render the full devotional lyrics accurately in ${langInfo.nativeScript} script, preserving every stanza, line break, and sacred chant pronunciation so a ${langInfo.name} reader can sing along authentically.`,
        `4. "meaning": Translate the devotional meaning/essence clearly and warmly into ${langInfo.name}.`,
        '',
        `Title: ${title.slice(0, 200)}`,
        `Subtitle: ${typeof subtitle === 'string' ? subtitle.slice(0, 300) : ''}`,
        `Original Script Lyrics:\n${typeof lyricsOriginal === 'string' ? lyricsOriginal.slice(0, 12000) : ''}`,
        `Transliteration Lyrics:\n${lyricsTransliteration.slice(0, 12000)}`,
        `Meaning:\n${typeof meaning === 'string' ? meaning.slice(0, 4000) : ''}`,
      ].join('\n');

      const response = await generateContentWithFallback(ai, prompt, {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: 'Bhajan title in the target Indian language.',
            },
            subtitle: {
              type: Type.STRING,
              description: 'Subtitle translated into the target Indian language.',
            },
            lyricsInTargetScript: {
              type: Type.STRING,
              description:
                'Complete bhajan lyrics accurately written in the target Indian script, preserving all stanza breaks.',
            },
            meaning: {
              type: Type.STRING,
              description:
                'Devotional meaning and contemplative essence translated into the target Indian language.',
            },
          },
          required: ['title', 'subtitle', 'lyricsInTargetScript', 'meaning'],
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        return res.status(502).json({ error: 'Empty translation response from Gemini.' });
      }

      const parsed = JSON.parse(extractCleanJson(rawText)) as TranslatedBhajanPayload;
      if (
        typeof parsed.title !== 'string' ||
        typeof parsed.lyricsInTargetScript !== 'string'
      ) {
        return res.status(502).json({ error: 'Malformed translation payload.' });
      }

      if (translationCache.size > 300) {
        const firstKey = translationCache.keys().next().value;
        if (firstKey) translationCache.delete(firstKey);
      }
      translationCache.set(cacheKey, parsed);

      return res.json(parsed);
    } catch (error) {
      console.error('Translation API error:', error);
      return res.status(500).json({
        error: formatApiError(error, 'Unable to translate bhajan at this moment.'),
      });
    }
  });

  // 2. AI Bhajan, Aarti, Stotra & Soul-Touching Lyrics Composer
  app.post('/api/ai/compose', async (req, res) => {
    try {
      const {
        deity,
        mood,
        theme,
        targetLanguage,
        form,
        stanzaCount,
        ragam,
        talam,
        instrument,
        vocalStyle,
        vocalAge,
      } = req.body ?? {};
      const langKey =
        typeof targetLanguage === 'string' && SUPPORTED_LANGUAGES[targetLanguage]
          ? targetLanguage
          : 'en';
      const langInfo = SUPPORTED_LANGUAGES[langKey];

      const safeDeity =
        typeof deity === 'string' && deity.trim().length > 0
          ? deity.trim().slice(0, 40)
          : 'Universal';
      const safeMood =
        typeof mood === 'string' && mood.trim().length > 0
          ? mood.trim().slice(0, 60)
          : 'Soul-Touching';
      const allowedForms = new Set(['Bhajan', 'Aarti', 'Stotra', 'Mantra', 'Soul Lyrics']);
      const safeForm =
        typeof form === 'string' && allowedForms.has(form.trim())
          ? form.trim()
          : 'Bhajan';
      const safeStanzas =
        Number(stanzaCount) === 2 || Number(stanzaCount) === 6 ? Number(stanzaCount) : 4;
      const safeTheme =
        typeof theme === 'string' && theme.trim().length > 0
          ? theme.trim().slice(0, 400)
          : 'Quiet evening surrender, gratitude, and peace of heart';
      const safeRagam =
        typeof ragam === 'string' && ragam.trim().length > 0 ? ragam.trim().slice(0, 90) : '';
      const safeTalam =
        typeof talam === 'string' && talam.trim().length > 0 ? talam.trim().slice(0, 90) : '';
      const safeInstrumentHint =
        typeof instrument === 'string' && VALID_INSTRUMENT_IDS.includes(instrument.trim())
          ? instrument.trim()
          : '';
      const safeVocalStyle =
        typeof vocalStyle === 'string' && vocalStyle.trim().length > 0
          ? vocalStyle.trim().slice(0, 360)
          : '';
      const safeVocalAge =
        typeof vocalAge === 'string' && vocalAge.trim().length > 0 && vocalAge !== 'auto'
          ? vocalAge.trim().slice(0, 40)
          : '';

      const ai = getGeminiClient();

      const prompt = [
        `You are a reverent Sanātana Dharma devotional poet composing an original, deeply soul-touching ${safeForm}.`,
        `Deity / Focus: ${safeDeity}`,
        `Devotional Form: ${safeForm}`,
        `Mood / Occasion: ${safeMood}`,
        `Devotee Request / Theme: ${safeTheme}`,
        `Preferred Language & Script: ${langInfo.name} (${langInfo.nativeScript})`,
        safeRagam ? `Preferred Classical Ragam: ${safeRagam}` : '',
        safeTalam ? `Preferred Classical Talam: ${safeTalam}` : '',
        safeInstrumentHint ? `Preferred Classical Instrument: ${safeInstrumentHint}` : '',
        safeVocalStyle
          ? `Intended Singing Tradition & Vocal Direction (tailor prosody, meter, and bhava to fit this singing lineage): ${safeVocalStyle}`
          : '',
        safeVocalAge ? `Target Singer Age Register: ${safeVocalAge}` : '',
        '',
        `Compose a complete ${safeStanzas}-stanza ${safeForm} with a lyrical, memorable refrain (pallavi/mukhda).`,
        'Return valid JSON with:',
        `- title: lyrical devotional title in ${langInfo.name} (${langInfo.nativeScript}) (max 100 chars)`,
        `- subtitle: brief poetic 1-line subtitle in ${langInfo.name} (max 160 chars)`,
        `- openingVerse: memorable opening 1-2 line couplet in ${langInfo.name} (max 240 chars)`,
        `- lyricsOriginal: full ${safeStanzas}-stanza lyrics in ${langKey === 'en' ? 'Devanagari Hindi/Sanskrit' : langInfo.nativeScript} script, with newline (\\n) after each verse line and blank line (\\n\\n) between stanzas`,
        '- lyricsTransliteration: clear English phonetic transliteration (or English devotional verse if composed in English) matching every stanza with newline (\\n) after each line and blank line (\\n\\n) between stanzas',
        `- meaning: warm 3-4 sentence devotional meaning & spiritual essence in ${langInfo.name}`,
        '- ragam: authentic Hindustani & Carnatic classical Ragam suggestion suited to this composition (honor Preferred Classical Ragam if given)',
        '- talam: authentic classical Talam suggestion (honor Preferred Classical Talam if given)',
        '- bpm: integer suggested singing tempo between 56 and 136',
        `- recommendedInstrument: one of [${VALID_INSTRUMENT_IDS.join(', ')}] (honor Preferred Classical Instrument if given)`,
        '- hashtags: array of 8 trending social media hashtags starting with # (including #OnlyDevotional9 and #SanatanaDharma)',
      ]
        .filter(Boolean)
        .join('\n');

      const response = await generateContentWithFallback(
        ai,
        prompt,
        {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              openingVerse: { type: Type.STRING },
              lyricsOriginal: { type: Type.STRING },
              lyricsTransliteration: { type: Type.STRING },
              meaning: { type: Type.STRING },
              ragam: { type: Type.STRING },
              talam: { type: Type.STRING },
              bpm: { type: Type.INTEGER },
              recommendedInstrument: { type: Type.STRING },
              hashtags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: [
              'title',
              'subtitle',
              'openingVerse',
              'lyricsOriginal',
              'lyricsTransliteration',
              'meaning',
              'ragam',
              'talam',
              'bpm',
              'recommendedInstrument',
              'hashtags',
            ],
          },
        },
        { timeoutMs: 42000 }
      );

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        return res.status(502).json({ error: 'Empty response from composer.' });
      }
      const parsed = JSON.parse(extractCleanJson(rawText));
      const safeInstrument = safeInstrumentHint
        ? safeInstrumentHint
        : VALID_INSTRUMENT_IDS.includes(parsed.recommendedInstrument)
          ? parsed.recommendedInstrument
          : 'bansuri';
      const safeBpm = Math.max(56, Math.min(136, Number(parsed.bpm) || 82));
      const safeHashtags = Array.isArray(parsed.hashtags)
        ? parsed.hashtags
            .filter((h: unknown): h is string => typeof h === 'string' && h.trim().length > 1)
            .map((h: string) => (h.trim().startsWith('#') ? h.trim() : `#${h.trim()}`))
            .slice(0, 10)
        : ['#OnlyDevotional9', '#SanatanaDharma', '#BhajanLyrics'];

      return res.json({
        ...parsed,
        ragam: safeRagam || parsed.ragam,
        talam: safeTalam || parsed.talam,
        form: safeForm,
        bpm: safeBpm,
        recommendedInstrument: safeInstrument,
        hashtags: safeHashtags,
        language: langInfo.name,
      });
    } catch (error) {
      console.error('AI Compose error:', error);
      return res.status(getHttpStatusForError(error)).json({
        error: formatApiError(error, 'Unable to compose bhajan right now.'),
      });
    }
  });

  // 2b. AI Sacred Chant, Mantra & Japa Composer
  app.post('/api/ai/chant', async (req, res) => {
    try {
      const { deity, intention, chantType, repetitions, targetLanguage } = req.body ?? {};
      const langKey =
        typeof targetLanguage === 'string' && SUPPORTED_LANGUAGES[targetLanguage]
          ? targetLanguage
          : 'en';
      const langInfo = SUPPORTED_LANGUAGES[langKey];

      const safeDeity =
        typeof deity === 'string' && deity.trim().length > 0
          ? deity.trim().slice(0, 40)
          : 'Universal';

      const chantTypeMap: Record<string, string> = {
        'vedic-mantra': 'Vedic-style Sanskrit Invocation Chant (rhythmic 2-line shloka mantra)',
        'nama-japa': 'Sacred Nama Japa Chant (concise meditative repetitive divine name chant)',
        'dhyana-shloka': 'Dhyana Shloka (contemplative 4-line visualization verse in classical Sanskrit meter)',
        'peace-chant': 'Shanti Patha / Peace Chant (calming Vedic blessing for harmony and inner stillness)',
        'aarti-refrain': 'Devotional Kirtan & Aarti Refrain (call-and-response temple chorus chant)',
      };
      const safeTypeKey =
        typeof chantType === 'string' && chantTypeMap[chantType]
          ? chantType
          : 'vedic-mantra';
      const safeTypeDesc = chantTypeMap[safeTypeKey];

      const safeIntention =
        typeof intention === 'string' && intention.trim().length > 0
          ? intention.trim().slice(0, 320)
          : 'Inner peace, mental clarity, gratitude, and divine grace';

      const allowedReps = [11, 21, 54, 108];
      const safeReps = allowedReps.includes(Number(repetitions))
        ? Number(repetitions)
        : 108;

      const ai = getGeminiClient();

      const prompt = [
        'You are a reverent Sanskrit scholar and Sanātana Dharma acharya crafting an authentic, melodious devotional chant for meditation and japa.',
        `Deity / Divine Aspect: ${safeDeity}`,
        `Chant Style: ${safeTypeDesc}`,
        `Devotee Spiritual Intention: ${safeIntention}`,
        `Target Mala Repetitions: ${safeReps}`,
        `Target Explanation & Script Language: ${langInfo.name} (${langInfo.nativeScript})`,
        '',
        'Craft a deeply reverent, grammatically clean Sanskrit / devotional chant with clear rhythmic danda punctuation (। and ॥) so it sounds natural when chanted aloud.',
        'Return valid JSON with:',
        `- title: concise devotional chant title in ${langInfo.name} (max 90 chars)`,
        '- chantDevanagari: the sacred chant in clean Devanagari Sanskrit script with । and ॥ cadence markers',
        `- chantNativeScript: the same sacred chant written in ${langKey === 'en' ? 'clean IAST / English transliteration' : langInfo.nativeScript} script`,
        '- phoneticPronunciation: syllable-separated pronunciation guide with gentle pauses (e.g. "Om — Na-mah — Shi-vaa-ya") so any devotee can chant accurately',
        '- wordByWordMeaning: array of 4 to 8 objects { word, meaning } explaining key Sanskrit/devotional words in ' + langInfo.name,
        `- spiritualEssence: warm 2-3 sentence reflection on the meaning and spiritual resonance of the chant in ${langInfo.name}`,
        `- chantingGuidance: concise 2-sentence practical guidance on breath cadence, posture, and auspicious time of day (e.g. Brahma Muhurta, Sandhya) in ${langInfo.name}`,
        '- recommendedRepetitions: integer (11, 21, 54, or 108)',
        `- recommendedInstrument: one of [${VALID_INSTRUMENT_IDS.join(', ')}] (prefer om, tanpura, bells, shankha, bansuri, or veena)`,
        '- bpm: integer slow meditative pulse between 56 and 92',
      ].join('\n');

      const response = await generateContentWithFallback(
        ai,
        prompt,
        {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              chantDevanagari: { type: Type.STRING },
              chantNativeScript: { type: Type.STRING },
              phoneticPronunciation: { type: Type.STRING },
              wordByWordMeaning: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    word: { type: Type.STRING },
                    meaning: { type: Type.STRING },
                  },
                  required: ['word', 'meaning'],
                },
              },
              spiritualEssence: { type: Type.STRING },
              chantingGuidance: { type: Type.STRING },
              recommendedRepetitions: { type: Type.INTEGER },
              recommendedInstrument: { type: Type.STRING },
              bpm: { type: Type.INTEGER },
            },
            required: [
              'title',
              'chantDevanagari',
              'chantNativeScript',
              'phoneticPronunciation',
              'wordByWordMeaning',
              'spiritualEssence',
              'chantingGuidance',
              'recommendedRepetitions',
              'recommendedInstrument',
              'bpm',
            ],
          },
        },
        { timeoutMs: 42000 }
      );

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        return res.status(502).json({ error: 'Empty response from AI chant composer.' });
      }
      const parsed = JSON.parse(extractCleanJson(rawText));
      const safeInstrument = VALID_INSTRUMENT_IDS.includes(parsed.recommendedInstrument)
        ? parsed.recommendedInstrument
        : 'om';
      const safeBpm = Math.max(54, Math.min(96, Number(parsed.bpm) || 64));
      const parsedReps = allowedReps.includes(Number(parsed.recommendedRepetitions))
        ? Number(parsed.recommendedRepetitions)
        : safeReps;
      const wordByWord = Array.isArray(parsed.wordByWordMeaning)
        ? parsed.wordByWordMeaning
            .filter(
              (item: unknown): item is { word: string; meaning: string } =>
                Boolean(
                  item &&
                    typeof item === 'object' &&
                    typeof (item as { word?: unknown }).word === 'string' &&
                    typeof (item as { meaning?: unknown }).meaning === 'string'
                )
            )
            .slice(0, 10)
        : [];

      return res.json({
        title: String(parsed.title || `${safeDeity} Sacred Chant`).slice(0, 120),
        chantDevanagari: String(parsed.chantDevanagari || '').trim(),
        chantNativeScript: String(parsed.chantNativeScript || '').trim(),
        phoneticPronunciation: String(parsed.phoneticPronunciation || '').trim(),
        wordByWordMeaning: wordByWord,
        spiritualEssence: String(parsed.spiritualEssence || '').trim(),
        chantingGuidance: String(parsed.chantingGuidance || '').trim(),
        recommendedRepetitions: parsedReps,
        recommendedInstrument: safeInstrument,
        bpm: safeBpm,
        chantType: safeTypeKey,
        deity: safeDeity,
        language: langInfo.name,
      });
    } catch (error) {
      console.error('AI Chant Compose error:', error);
      return res.status(getHttpStatusForError(error)).json({
        error: formatApiError(error, 'Unable to create sacred chant right now.'),
      });
    }
  });

  // 3. AI Spiritual Guide & Verse Reflection Explainer
  app.post('/api/ai/guide', async (req, res) => {
    try {
      const { question, bhajanTitle, bhajanLyrics, targetLanguage } = req.body ?? {};

      if (typeof question !== 'string' || question.trim().length < 2) {
        return res
          .status(400)
          .json({ error: 'Please enter a verse, mood, or spiritual question.' });
      }

      const langKey =
        typeof targetLanguage === 'string' && SUPPORTED_LANGUAGES[targetLanguage]
          ? targetLanguage
          : 'en';
      const langInfo = SUPPORTED_LANGUAGES[langKey];
      const ai = getGeminiClient();

      const contextPart =
        typeof bhajanTitle === 'string' && bhajanTitle.trim().length > 0
          ? `\nContext Bhajan: ${bhajanTitle.slice(0, 140)}\nExcerpt:\n${
              typeof bhajanLyrics === 'string' ? bhajanLyrics.slice(0, 2500) : ''
            }\n`
          : '';

      const prompt = [
        `Respond warmly, reverently, and concisely in ${langInfo.name} (${langInfo.nativeScript}).`,
        'You are a knowledgeable Sanātana Dharma devotional guide helping devotees understand bhajan verses, spiritual symbolism, saint lineages, or offering a serene short prayer for their moment.',
        'Keep your answer clear, heartfelt, and well-structured in 2–4 short paragraphs (no markdown code fences or robotic phrasing).',
        contextPart,
        `Devotee's Question or Mood: ${question.trim().slice(0, 600)}`,
      ].join('\n');

      const response = await generateContentWithFallback(ai, prompt);

      const answer = (response.text ?? '').trim();
      if (!answer) {
        return res.status(502).json({ error: 'No guidance was returned.' });
      }

      return res.json({ answer });
    } catch (error) {
      console.error('AI Guide error:', error);
      return res.status(500).json({
        error: formatApiError(error, 'Unable to reach the spiritual guide right now.'),
      });
    }
  });

  // 4. Batch Webpage Catalog Translator (translates visible bhajan titles, subtitles & opening verses into selected Indian language)
  app.post('/api/translate-page', async (req, res) => {
    try {
      const { targetLanguage, items } = req.body ?? {};
      if (
        typeof targetLanguage !== 'string' ||
        !SUPPORTED_LANGUAGES[targetLanguage] ||
        targetLanguage === 'en'
      ) {
        return res.status(400).json({ error: 'Select a supported Indian language.' });
      }
      if (!Array.isArray(items) || items.length === 0) {
        return res.json({ translations: {} });
      }

      const safeItems = items
        .slice(0, 24)
        .filter(
          (item: unknown): item is TranslatedPageItem =>
            Boolean(item) &&
            typeof (item as TranslatedPageItem).id === 'string' &&
            typeof (item as TranslatedPageItem).title === 'string'
        )
        .map((item) => ({
          id: item.id.slice(0, 128),
          title: item.title.slice(0, 140),
          subtitle: typeof item.subtitle === 'string' ? item.subtitle.slice(0, 200) : '',
          openingVerse:
            typeof item.openingVerse === 'string' ? item.openingVerse.slice(0, 300) : '',
        }));

      const cacheKey = `${targetLanguage}::${safeItems.map((i) => i.id).join(',')}`;
      const cached = pageTranslationCache.get(cacheKey);
      if (cached) {
        return res.json({ translations: cached });
      }

      const langInfo = SUPPORTED_LANGUAGES[targetLanguage];
      const langRule = LANGUAGE_TRANSLATION_RULES[targetLanguage] || '';
      const ai = getGeminiClient();

      // Re-use individual item cache entries first, then translate missing items in fast 6-item sub-chunks
      const map: Record<string, TranslatedPageItem> = {};
      const missingItems: TranslatedPageItem[] = [];
      for (const item of safeItems) {
        const singleCached = pageTranslationCache.get(`${targetLanguage}::item::${item.id}`)?.[item.id];
        if (singleCached) {
          map[item.id] = singleCached;
        } else {
          missingItems.push(item);
        }
      }

      const CHUNK_SIZE = 6;
      const chunks: TranslatedPageItem[][] = [];
      for (let idx = 0; idx < missingItems.length; idx += CHUNK_SIZE) {
        chunks.push(missingItems.slice(idx, idx + CHUNK_SIZE));
      }

      let firstChunkError: unknown = null;
      await runWithConcurrency(chunks, 2, async (chunk) => {
        const prompt = [
          `Translate each item into natural ${langInfo.name} (${langInfo.nativeScript}).`,
          langRule,
          'Keep exact "id". Render "title", "subtitle", and "openingVerse" purely in target script with zero leftover English.',
          JSON.stringify(chunk),
        ].join('\n');

        try {
          const response = await withTranslationSlot(() =>
            generateContentWithFallback(
              ai,
              prompt,
              {
                responseMimeType: 'application/json',
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    items: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          title: { type: Type.STRING },
                          subtitle: { type: Type.STRING },
                          openingVerse: { type: Type.STRING },
                        },
                        required: ['id', 'title', 'subtitle', 'openingVerse'],
                      },
                    },
                  },
                  required: ['items'],
                },
              },
              { preferLite: true, timeoutMs: 38000, maxAttempts: 2 }
            )
          );

          const rawText = (response.text ?? '').trim();
          if (!rawText) return;
          const parsed = JSON.parse(extractCleanJson(rawText)) as {
            items?: TranslatedPageItem[];
          };
          if (Array.isArray(parsed.items)) {
            for (const item of parsed.items) {
              if (item && typeof item.id === 'string' && typeof item.title === 'string') {
                map[item.id] = item;
                if (pageTranslationCache.size > 400) {
                  const firstKey = pageTranslationCache.keys().next().value;
                  if (firstKey) pageTranslationCache.delete(firstKey);
                }
                pageTranslationCache.set(`${targetLanguage}::item::${item.id}`, {
                  [item.id]: item,
                });
              }
            }
          }
        } catch (err) {
          if (!firstChunkError) firstChunkError = err;
        }
      });

      if (Object.keys(map).length === 0 && firstChunkError) {
        throw firstChunkError;
      }

      if (pageTranslationCache.size > 400) {
        const firstKey = pageTranslationCache.keys().next().value;
        if (firstKey) pageTranslationCache.delete(firstKey);
      }
      pageTranslationCache.set(cacheKey, map);

      return res.json({ translations: map });
    } catch (error) {
      const status = getHttpStatusForError(error);
      if (status === 429) {
        console.warn('Page Translation API quota limit reached (429).');
      } else {
        console.error('Page Translation API error:', error);
      }
      return res.status(status).json({
        error: formatApiError(error, 'Unable to translate webpage catalog right now.'),
      });
    }
  });

  // 5. AI Classical Musicology (Ragam, Talam, BPM, Shruti, Solo Instrument) & Trending Social Media Hashtags
  app.post('/api/ai/music-meta', async (req, res) => {
    try {
      const { bhajanId, title, deity, category, mood, lyrics, targetLanguage } =
        req.body ?? {};

      if (typeof title !== 'string' || title.trim().length === 0) {
        return res.status(400).json({ error: 'Bhajan title is required.' });
      }

      const langKey =
        typeof targetLanguage === 'string' && SUPPORTED_LANGUAGES[targetLanguage]
          ? targetLanguage
          : 'en';
      const langInfo = SUPPORTED_LANGUAGES[langKey];
      const safeId =
        typeof bhajanId === 'string' && bhajanId.length <= 128
          ? bhajanId
          : title.slice(0, 64);
      const cacheKey = `${safeId}::${langKey}`;

      const cached = musicMetaCache.get(cacheKey);
      if (cached) {
        return res.json(cached);
      }

      const ai = getGeminiClient();
      const prompt = [
        'You are a master Indian classical musicologist (Hindustani & Carnatic) and devotional social media strategist.',
        `Analyze this devotional song and return authentic classical Ragam, Talam, BPM, Shruti scale, recommended Indian classical solo background instrument, and 10 trending social media hashtags (for Instagram Reels, YouTube Shorts, and Bhakti sharing).`,
        `Write descriptive labels naturally in ${langInfo.name} (${langInfo.nativeScript}) while keeping classical Ragam/Talam names clear and recognizable.`,
        `Title: ${title.slice(0, 140)}`,
        `Deity: ${typeof deity === 'string' ? deity.slice(0, 40) : 'Universal'}`,
        `Form: ${typeof category === 'string' ? category.slice(0, 40) : 'Bhajan'}`,
        `Mood: ${typeof mood === 'string' ? mood.slice(0, 40) : 'Soul-Touching'}`,
        `Lyrics excerpt:\n${typeof lyrics === 'string' ? lyrics.slice(0, 2200) : ''}`,
        '',
        `Choose recommendedInstrument strictly from: ${VALID_INSTRUMENT_IDS.join(', ')}`,
        'Hashtags must include #OnlyDevotional9 and #SanatanaDharma plus 8 highly relevant trending devotional hashtags (in English/transliteration and optionally 1-2 regional tags).',
      ].join('\n');

      const response = await generateContentWithFallback(ai, prompt, {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ragam: {
              type: Type.STRING,
              description: 'Primary classical Ragam (include both Hindustani & Carnatic equivalent if applicable).',
            },
            alternateRagams: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '2-3 compatible alternate classical Ragas.',
            },
            talam: {
              type: Type.STRING,
              description: 'Classical Talam and beat count (e.g., Keherwa Tal 8 beats / Adi Tala).',
            },
            bpm: {
              type: Type.INTEGER,
              description: 'Recommended tempo in BPM between 56 and 136.',
            },
            tempoLabel: {
              type: Type.STRING,
              description: 'Laya / tempo character (e.g., Madhya Laya - Soulful & Flowing).',
            },
            shruti: {
              type: Type.STRING,
              description: 'Recommended singing scale / Shruti (e.g., C# / Kali 1).',
            },
            recommendedInstrument: {
              type: Type.STRING,
              description: 'Best Indian classical solo instrument ID from the provided list.',
            },
            hashtags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '10 trending social media hashtags starting with #.',
            },
          },
          required: [
            'ragam',
            'alternateRagams',
            'talam',
            'bpm',
            'tempoLabel',
            'shruti',
            'recommendedInstrument',
            'hashtags',
          ],
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        return res.status(502).json({ error: 'Empty classical music suggestion response.' });
      }
      const parsed = JSON.parse(extractCleanJson(rawText));
      const safeInstrument = VALID_INSTRUMENT_IDS.includes(parsed.recommendedInstrument)
        ? parsed.recommendedInstrument
        : 'bansuri';
      const safeBpm = Math.max(56, Math.min(136, Number(parsed.bpm) || 82));
      const safeHashtags = Array.isArray(parsed.hashtags)
        ? Array.from(
            new Set(
              parsed.hashtags
                .filter((h: unknown): h is string => typeof h === 'string' && h.trim().length > 1)
                .map((h: string) => (h.trim().startsWith('#') ? h.trim() : `#${h.trim()}`))
            )
          ).slice(0, 12)
        : ['#OnlyDevotional9', '#SanatanaDharma', '#BhajanLyrics'];

      const result = {
        ragam: String(parsed.ragam || 'Raga Yaman (Kalyani)'),
        alternateRagams: Array.isArray(parsed.alternateRagams)
          ? parsed.alternateRagams.filter((r: unknown): r is string => typeof r === 'string').slice(0, 3)
          : [],
        talam: String(parsed.talam || 'Keherwa Tal (8 beats)'),
        bpm: safeBpm,
        tempoLabel: String(parsed.tempoLabel || 'Madhya Laya'),
        shruti: String(parsed.shruti || 'C# / Kali 1'),
        recommendedInstrument: safeInstrument,
        hashtags: safeHashtags,
        aiGenerated: true,
      };

      if (musicMetaCache.size > 200) {
        const firstKey = musicMetaCache.keys().next().value;
        if (firstKey) musicMetaCache.delete(firstKey);
      }
      musicMetaCache.set(cacheKey, result);

      return res.json(result);
    } catch (error) {
      console.error('AI Music Meta error:', error);
      return res.status(500).json({
        error: formatApiError(
          error,
          'Unable to generate classical music suggestions right now.'
        ),
      });
    }
  });

  // 5b. AI Song Transcript Generator (Structured Suno / Udio / Lyria / AI Music Tool Script)
  app.post('/api/ai/transcript', async (req, res) => {
    try {
      const {
        title,
        deity,
        mood,
        lyrics,
        ragam,
        talam,
        bpm,
        tempo,
        tuning,
        instrument,
        vocalStyle,
        vocalAge,
        toolPreset,
        targetLanguage,
      } = req.body ?? {};

      const rawSafeLyrics = typeof lyrics === 'string' ? lyrics.trim().slice(0, 9000) : '';
      // Bound lyrics on a clean stanza/line boundary to ~2600 chars (matches Suno/Udio ~3000-char song limit & prevents model timeouts)
      let safeLyrics = rawSafeLyrics;
      let lyricsCondensed = false;
      if (rawSafeLyrics.length > 2600) {
        const slice = rawSafeLyrics.slice(0, 2600);
        const lastStanzaBreak = slice.lastIndexOf('\n\n');
        const lastLineBreak = slice.lastIndexOf('\n');
        const cutAt =
          lastStanzaBreak > 1400
            ? lastStanzaBreak
            : lastLineBreak > 1600
              ? lastLineBreak
              : 2600;
        safeLyrics = slice.slice(0, cutAt).trim();
        lyricsCondensed = true;
      }
      const hasCustomTitle = typeof title === 'string' && title.trim().length > 0;
      const safeTitle = hasCustomTitle ? title.trim().slice(0, 140) : '';

      if (safeLyrics.length < 10) {
        return res.status(400).json({
          error: 'Please paste or select bhajan lyrics (at least 10 characters) to generate an AI song transcript.',
        });
      }

      const langKey =
        typeof targetLanguage === 'string' && SUPPORTED_LANGUAGES[targetLanguage]
          ? targetLanguage
          : 'en';
      const langInfo = SUPPORTED_LANGUAGES[langKey];

      const safePreset =
        toolPreset === 'lyria' || toolPreset === 'studio' ? toolPreset : 'suno';
      const safeVocal =
        typeof vocalStyle === 'string' && vocalStyle.trim().length > 0
          ? vocalStyle.trim().slice(0, 360)
          : 'Soulful Indian Classical Devotional Vocal';
      const safeVocalAge =
        typeof vocalAge === 'string' && vocalAge.trim().length > 0 && vocalAge !== 'auto'
          ? vocalAge.trim().slice(0, 40)
          : '';
      const safeInstrument =
        typeof instrument === 'string' && VALID_INSTRUMENT_IDS.includes(instrument)
          ? instrument
          : 'bansuri';
      const safeDeity =
        typeof deity === 'string' && deity.trim().length > 0
          ? deity.trim().slice(0, 40)
          : '';
      const safeMood =
        typeof mood === 'string' && mood.trim().length > 0
          ? mood.trim().slice(0, 60)
          : '';
      const safeRagam =
        typeof ragam === 'string' && ragam.trim().length > 0 ? ragam.trim().slice(0, 90) : '';
      const safeTalam =
        typeof talam === 'string' && talam.trim().length > 0 ? talam.trim().slice(0, 90) : '';
      const safeTempo =
        typeof tempo === 'string' && tempo.trim().length > 0 ? tempo.trim().slice(0, 160) : '';
      const safeTuning =
        typeof tuning === 'string' && tuning.trim().length > 0 ? tuning.trim().slice(0, 160) : '';
      const safeBpmHint =
        typeof bpm === 'number' && !Number.isNaN(bpm) && bpm > 0
          ? Math.max(56, Math.min(136, Math.round(bpm)))
          : null;

      const lyricsDigest = crypto
        .createHash('sha1')
        .update(safeLyrics)
        .digest('hex')
        .slice(0, 16);
      const cacheKey = [
        lyricsDigest,
        safeTitle.slice(0, 40),
        safeDeity,
        safeMood,
        safeRagam,
        safeTalam,
        safeTempo.slice(0, 80),
        safeTuning.slice(0, 80),
        safeBpmHint ?? 'auto',
        safePreset,
        safeVocal.slice(0, 140),
        safeVocalAge || 'auto',
        safeInstrument,
        langKey,
      ].join('::');

      const cached = transcriptCache.get(cacheKey);
      if (cached) {
        return res.json(cached);
      }

      const ai = getGeminiClient();
      const formatInstruction =
        safePreset === 'lyria'
          ? 'Format as a Lyria / AI Music Director Cue Sheet using section tags like [Intro - Alap], [Pallavi / Chorus], [Interlude - Solo], [Charanam / Verse], [Bridge], [Outro].'
          : safePreset === 'studio'
            ? 'Format as a Universal AI Song Script using [Intro], [Chorus], [Verse 1], [Instrumental Interlude], [Verse 2], [Bridge], [Outro] tags and brief dynamics like (softly), (chorus swell).'
            : 'Format for Suno / Udio Custom Mode using clean bracketed tags ([Intro], [Alap], [Chorus], [Verse 1], [Instrumental Solo], [Verse 2], [Outro]) and concise stylePrompt under 210 chars.';

      const prompt = [
        'You are an Indian classical music producer and AI music prompt engineer for Sanātana Dharma devotional songs.',
        'Transform the source lyrics below into a concise, production-ready AI song transcript without duplicating stanzas. If the input contains both native script and English transliteration of the same verses, include each verse only ONCE per output field.',
        lyricsCondensed
          ? 'Note: These are the primary verses of a longer devotional text. Craft a cohesive, complete 3–5 minute song script from these verses.'
          : '',
        formatInstruction,
        '',
        hasCustomTitle
          ? `Song Title: ${safeTitle}`
          : 'Song Title: Infer an authentic devotional title from the lyrics.',
        safeDeity ? `Deity: ${safeDeity}` : 'Deity: Auto-detect from lyrics.',
        safeMood ? `Mood: ${safeMood}` : 'Mood: Auto-detect from lyrics.',
        `Vocal Style & Singing Tradition Direction: ${safeVocal}`,
        safeVocalAge
          ? `Vocal Age & Register Requirement: ${safeVocalAge} (explicitly reflect this singer age/register timbre in stylePrompt, vocal cues, and productionNotes)`
          : '',
        `Lead Instrument: ${safeInstrument}`,
        safeRagam ? `Required Ragam: ${safeRagam}` : 'Ragam: Select an authentic Hindustani/Carnatic Ragam.',
        safeTalam ? `Required Talam: ${safeTalam}` : 'Talam: Select an authentic Talam & beat count.',
        safeTempo
          ? `Required Tempo / Pacing Guidance: ${safeTempo}`
          : 'Tempo / Pacing Guidance: Provide a concise natural tempo description (e.g., "Slow to medium, allowing the philosophical meaning to unfold.").',
        safeTuning
          ? `Required Pitch / Tuning Guidance: ${safeTuning}`
          : 'Pitch / Tuning Guidance: Provide concise shruti/tuning guidance (e.g., "Standard Carnatic pitch; no special tuning is required.").',
        safeBpmHint ? `Required BPM: ${safeBpmHint}` : 'BPM: Select authentic tempo (56-136).',
        `Target Language: ${langInfo.name} (${langInfo.nativeScript})`,
        '',
        'Source Lyrics:',
        safeLyrics,
        '',
        'Return compact valid JSON:',
        `- title: title in ${langInfo.name}`,
        '- stylePrompt: comma-separated English style prompt (<210 chars: classical genre, Ragam, Talam, BPM, tempo feel, tuning/pitch feel, exact vocal texture/age/lineage descriptors without trademarked artist names when not allowed by Suno/Udio—describe the sonic timbre, gamakas, diction, solo instrument, tanpura, temple acoustics, mood)',
        `- structuredTranscript: tagged AI song transcript ([Intro], [Chorus], [Verse 1], [Interlude - ${safeInstrument} Solo], etc.) in ${langInfo.nativeScript} script (keep under 2600 chars, no duplicated stanzas)`,
        '- phoneticSingableTranscript: same tagged transcript in clean Romanized phonetic Latin spelling for AI vocals (keep under 2600 chars)',
        '- ragam: classical Ragam (honor Required Ragam if given)',
        '- talam: classical Talam (honor Required Talam if given)',
        '- tempoDescription: concise 1-sentence tempo & pacing description (honor Required Tempo / Pacing Guidance if given)',
        '- tuning: concise 1-sentence pitch / tuning guidance (honor Required Pitch / Tuning Guidance if given)',
        '- bpm: integer 56-136 (honor Required BPM if given)',
        `- recommendedInstrument: one of [${VALID_INSTRUMENT_IDS.join(', ')}]`,
        `- productionNotes: 2-3 brief cues in ${langInfo.name} capturing the requested singing tradition, vocal age/register, tempo, tuning, reverb, tanpura, and instrument layering`,
      ]
        .filter(Boolean)
        .join('\n');

      const response = await generateContentWithFallback(
        ai,
        prompt,
        {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              stylePrompt: { type: Type.STRING },
              structuredTranscript: { type: Type.STRING },
              phoneticSingableTranscript: { type: Type.STRING },
              ragam: { type: Type.STRING },
              talam: { type: Type.STRING },
              tempoDescription: { type: Type.STRING },
              tuning: { type: Type.STRING },
              bpm: { type: Type.INTEGER },
              recommendedInstrument: { type: Type.STRING },
              productionNotes: { type: Type.STRING },
            },
            required: [
              'title',
              'stylePrompt',
              'structuredTranscript',
              'phoneticSingableTranscript',
              'ragam',
              'talam',
              'tempoDescription',
              'tuning',
              'bpm',
              'recommendedInstrument',
              'productionNotes',
            ],
          },
        },
        { timeoutMs: 32000, maxAttempts: 2 }
      );

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        return res.status(502).json({ error: 'Empty AI song transcript response.' });
      }
      const parsed = JSON.parse(extractCleanJson(rawText));
      const finalInstrument = VALID_INSTRUMENT_IDS.includes(parsed.recommendedInstrument)
        ? parsed.recommendedInstrument
        : safeInstrument;
      const finalBpm =
        safeBpmHint ?? Math.max(56, Math.min(136, Number(parsed.bpm) || 82));

      const result = {
        title: String(parsed.title || safeTitle || 'Devotional Bhajan'),
        stylePrompt: String(parsed.stylePrompt || ''),
        structuredTranscript: String(parsed.structuredTranscript || ''),
        phoneticSingableTranscript: String(parsed.phoneticSingableTranscript || ''),
        ragam: safeRagam || String(parsed.ragam || 'Raga Yaman (Kalyani)'),
        talam: safeTalam || String(parsed.talam || 'Keherwa Tal (8 beats)'),
        tempoDescription:
          safeTempo ||
          String(
            parsed.tempoDescription ||
              'Slow to medium, allowing the philosophical meaning to unfold.'
          ),
        tuning:
          safeTuning ||
          String(
            parsed.tuning || 'Standard Carnatic pitch; no special tuning is required.'
          ),
        bpm: finalBpm,
        recommendedInstrument: finalInstrument,
        productionNotes: String(parsed.productionNotes || ''),
      };

      if (transcriptCache.size > 150) {
        const firstKey = transcriptCache.keys().next().value;
        if (firstKey) transcriptCache.delete(firstKey);
      }
      transcriptCache.set(cacheKey, result);

      return res.json(result);
    } catch (error) {
      const status = getHttpStatusForError(error);
      console.error('AI Transcript error:', error);
      return res.status(status).json({
        error: formatApiError(
          error,
          'Unable to generate AI song transcript right now.'
        ),
      });
    }
  });

  // 6. Authentic Meditative Human Vedic Om Chant Audio (cached 24kHz WAV via Gemini 3.8 TTS)
  let cachedOmWav: Buffer | null = null;
  let omWavPromise: Promise<Buffer | null> | null = null;

  app.get('/api/audio/om', async (_req, res) => {
    try {
      if (cachedOmWav) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.send(cachedOmWav);
      }

      if (!omWavPromise) {
        omWavPromise = (async () => {
          const ai = getGeminiClient('v1beta');
          const response = await ai.models.generateContent({
            model: 'gemini-3.8-flash-tts',
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: 'Aaaaaaaaauuuuuuuummmmmmmm... Aaaaaaaaauuuuuuuummmmmmmm... Aaaaaaaaauuuuuuuummmmmmmm...',
                    speechMetadata: {
                      style:
                        'Deep, slow, serene meditative Indian Vedic monk chanting the sacred syllable Om on a steady low resonant pitch in a quiet temple, long smooth sustained breathy vowels transitioning gently from Ah to Oh to Mmm, deeply peaceful and reverent',
                    },
                  },
                ],
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: 'Charon' },
                },
              },
            },
          });

          const base64Audio =
            response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
          if (!base64Audio) {
            return null;
          }
          return Buffer.from(base64Audio, 'base64');
        })().finally(() => {
          omWavPromise = null;
        });
      }

      const wav = await omWavPromise;
      if (!wav) {
        return res.status(502).json({ error: 'Unable to generate Om vocal audio.' });
      }
      cachedOmWav = wav;
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.send(cachedOmWav);
    } catch (error) {
      console.error('Om TTS Audio error:', error);
      return res.status(500).json({
        error: error instanceof Error ? error.message : 'Unable to generate Om audio.',
      });
    }
  });

  // 6a-2. Authentic Sacred Mantra Chanting Audio Endpoint (Shuddha Uccharana Sanskrit Chanting, Cached per Mantra)
  interface SacredChantSpec {
    text: string;
    style: string;
    voiceName: 'Charon' | 'Fenrir' | 'Kore' | 'Zephyr' | 'Puck';
  }

  const VEDIC_CHANT_BASE_STYLE =
    'Authentic Indian Vedic temple chanting with strict Sanskrit Shuddha Uccharana: crystal-clear short and long vowels (hrasva and dirgha), full final inherent "a" vowels (never schwa-deleted), crisp aspirated consonants, authentic visarga echo (Namaha, Bhuvaha, Svaha), smooth nasal anusvara, steady meditative shruti pitch, unhurried reverent temple rhythm, and calm pauses at every danda without rushing or Western accent';

  const SACRED_CHANT_AUDIO_SPECS: Record<string, SacredChantSpec> = {
    'om-namo-venkatesaya': {
      text: 'ॐ नमो वेङ्कटेशाय ॥ ॐ नमो वेङ्कटेशाय ॥ ॐ नमो वेङ्कटेशाय ॥ श्री श्रीनिवासाय गोविन्दाय नमो नमः ॥ ॐ नमो वेङ्कटेशाय ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Deep, warm, serene South Indian Tirumala temple Vedic priest baritone voice steeped in bhakti`,
      voiceName: 'Charon',
    },
    'gayatri-mantra': {
      text: 'ॐ भूर्भुवः स्वः । तत्सवितुर्वरेण्यं । भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥ ॐ भूर्भुवः स्वः । तत्सवितुर्वरेण्यं । भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Luminous, crystal-clear classical Indian devotional voice chanting the Rigvedic Gayatri Mahamantra (Rigveda 3.62.10) with sacred dawn serenity`,
      voiceName: 'Kore',
    },
    'swamiye-sharanam-ayyappa': {
      text: 'स्वामिये शरणम् अय्यप्पा ॥ स्वामिये शरणम् अय्यप्पा ॥ हरिहरात्मज शरणम् अय्यप्पा ॥ स्वामिये शरणम् अय्यप्पा ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Heartfelt Sabarimala Sharanu Gosha temple chanting in a warm, steadfast South Indian devotional baritone voice filled with surrender and serenity`,
      voiceName: 'Charon',
    },
    'sri-ram-jaya-ram': {
      text: 'श्री राम जय राम जय जय राम ॥ श्री राम जय राम जय जय राम ॥ श्री राम जय राम जय जय राम ॥ श्री राम जय राम जय जय राम ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Gentle, warm, deeply meditative Indian devotional baritone chanting the 13-syllable Sri Rama Taraka Mantra with tender clarity and steady peaceful cadence`,
      voiceName: 'Charon',
    },
    'sri-krishna-govind': {
      text: 'श्री कृष्ण गोविन्द हरे मुरारे । हे नाथ नारायण वासुदेव ॥ श्री कृष्ण गोविन्द हरे मुरारे । हे नाथ नारायण वासुदेव ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Sweet, tender, serene Vrindavan Indian female devotional voice chanting with unhurried lyrical bhakti and crystal-clear Sanskrit syllables`,
      voiceName: 'Zephyr',
    },
    'om-gam-ganapataye': {
      text: 'ॐ गं गणपतये नमः ॥ ॐ गं गणपतये नमः ॥ ॐ गं गणपतये नमः ॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥ ॐ गं गणपतये नमः ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Auspicious, resonant, clear Indian Vedic priest baritone chanting the Ganapati Moola Mantra and Vakratunda Shloka with crisp Sanskrit articulation`,
      voiceName: 'Fenrir',
    },
    'om-namo-narayanaya': {
      text: 'ॐ नमो नारायणाय ॥ ॐ नमो नारायणाय ॥ ॐ नमो नारायणाय ॥ ॐ नमो नारायणाय ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Calm, oceanic, deeply peaceful Indian male devotional voice chanting the sacred Ashtakshara Mahamantra on a steady meditative shruti`,
      voiceName: 'Charon',
    },
    'om-namo-vasudevaya': {
      text: 'ॐ नमो भगवते वासुदेवाय ॥ ॐ नमो भगवते वासुदेवाय ॥ ॐ नमो भगवते वासुदेवाय ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Warm, dignified, contemplative Indian Vedic acharya baritone chanting the Dwadashakshara Mahamantra with unhurried resonant Sanskrit clarity`,
      voiceName: 'Fenrir',
    },
    'sri-anjaneyam': {
      text: 'श्री आञ्जनेयं प्रसन्नाञ्जनेयं । प्रभादिव्यकायं प्रकीर्तिप्रदायम् ॥ ॐ श्री हनुमते नमः ॥ श्री आञ्जनेयं प्रसन्नाञ्जनेयं ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Strong, dignified, deeply devoted Indian baritone chanting the Sri Anjaneyam Dhyana Stotram with fearless Veera and Bhakti rasa`,
      voiceName: 'Fenrir',
    },
    'om-narasimhaya': {
      text: 'उग्रं वीरं महाविष्णुं ज्वलन्तं सर्वतोमुखम् । नृसिंहं भीषणं भद्रं मृत्युमृत्युं नमाम्यहम् ॥ ॐ नमो भगवते नरसिंहाय नमः ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Majestic, commanding yet deeply compassionate South Indian temple Vedic priest baritone chanting the Narasimha Maha Mantra with crisp classical meter`,
      voiceName: 'Fenrir',
    },
    'lakshmi-mantram': {
      text: 'ॐ श्रीं ह्रीं श्रीं कमले कमलालये प्रसीद प्रसीद । ॐ श्रीं ह्रीं श्रीं महालक्ष्म्यै नमः ॥ ॐ श्रीं महालक्ष्म्यै नमः ॥',
      style: `${VEDIC_CHANT_BASE_STYLE}. Auspicious, luminous, soothing Indian female temple vocal chanting the Sri Mahalakshmi Kamalavasini mantra with graceful, exact Sanskrit beeja pronunciation`,
      voiceName: 'Kore',
    },
  };

  function ensureWavBuffer(rawBuf: Buffer, sampleRate = 24000, channels = 1, bitsPerSample = 16): Buffer {
    if (
      rawBuf.length >= 12 &&
      rawBuf.toString('ascii', 0, 4) === 'RIFF' &&
      rawBuf.toString('ascii', 8, 12) === 'WAVE'
    ) {
      return rawBuf;
    }
    const byteRate = sampleRate * channels * (bitsPerSample / 8);
    const blockAlign = channels * (bitsPerSample / 8);
    const header = Buffer.alloc(44);
    header.write('RIFF', 0, 4, 'ascii');
    header.writeUInt32LE(36 + rawBuf.length, 4);
    header.write('WAVE', 8, 4, 'ascii');
    header.write('fmt ', 12, 4, 'ascii');
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20); // PCM
    header.writeUInt16LE(channels, 22);
    header.writeUInt32LE(sampleRate, 24);
    header.writeUInt32LE(byteRate, 28);
    header.writeUInt16LE(blockAlign, 32);
    header.writeUInt16LE(bitsPerSample, 34);
    header.write('data', 36, 4, 'ascii');
    header.writeUInt32LE(rawBuf.length, 40);
    return Buffer.concat([header, rawBuf]);
  }

  const chantAudioCache = new Map<string, Buffer>();
  const chantAudioPromises = new Map<string, Promise<Buffer | null>>();
  const CHANT_CACHE_DIR = path.resolve(__dirname, '.chant-cache');

  app.get('/api/audio/chant/:chantId', async (req, res) => {
    try {
      const chantId = String(req.params.chantId || '').trim().toLowerCase();
      if (!/^[a-z0-9-]+$/.test(chantId)) {
        return res.status(400).json({ error: 'Invalid sacred chant preset.' });
      }

      // 0. Always prefer the verified authentic original musical temple chanting MP3 on disk
      const originalMp3Candidates = [
        path.resolve(__dirname, 'public', 'audio', 'instruments', `${chantId}.mp3`),
        path.resolve(__dirname, 'dist', 'audio', 'instruments', `${chantId}.mp3`),
      ];
      for (const candidate of originalMp3Candidates) {
        if (fs.existsSync(candidate)) {
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=86400');
          return res.sendFile(candidate);
        }
      }

      const spec = SACRED_CHANT_AUDIO_SPECS[chantId];
      if (!spec) {
        return res.status(404).json({ error: 'Unknown sacred chant preset.' });
      }

      // 1. Check in-memory cache
      const cached = chantAudioCache.get(chantId);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.send(cached);
      }

      // 2. Check persisted disk cache of accurate Shuddha Uccharana WAV
      const diskCacheFile = path.join(CHANT_CACHE_DIR, `${chantId}-v7.wav`);
      if (fs.existsSync(diskCacheFile)) {
        try {
          const diskWav = fs.readFileSync(diskCacheFile);
          if (diskWav.length > 1024) {
            chantAudioCache.set(chantId, diskWav);
            res.setHeader('Content-Type', 'audio/wav');
            res.setHeader('Cache-Control', 'public, max-age=86400');
            return res.send(diskWav);
          }
        } catch {
          // proceed to generate
        }
      }

      // 3. Generate scripturally accurate Sanskrit Vedic chanting via Gemini 3.8 TTS
      let pending = chantAudioPromises.get(chantId);
      if (!pending) {
        pending = (async () => {
          try {
            const ai = getGeminiClient('v1beta');
            const models: Array<'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts'> = [
              'gemini-3.8-flash-tts',
              'gemini-3.8-flash-lite-tts',
            ];
            for (const modelName of models) {
              try {
                const response = await withTimeout(
                  ai.models.generateContent({
                    model: modelName,
                    contents: [
                      {
                        role: 'user',
                        parts: [
                          {
                            text: spec.text,
                            speechMetadata: {
                              style: spec.style,
                            },
                          },
                        ],
                      },
                    ],
                    config: {
                      responseModalities: ['AUDIO'],
                      speechConfig: {
                        voiceConfig: {
                          prebuiltVoiceConfig: { voiceName: spec.voiceName },
                        },
                      },
                    },
                  }),
                  28000,
                  modelName
                );

                const base64Audio =
                  response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
                if (base64Audio) {
                  return ensureWavBuffer(Buffer.from(base64Audio, 'base64'));
                }
              } catch (err) {
                console.warn(`Sacred chant TTS (${chantId}) with ${modelName} failed:`, err);
              }
            }
          } catch (err) {
            console.warn(`Sacred chant TTS client unavailable for ${chantId}:`, err);
          }
          return null;
        })().finally(() => {
          chantAudioPromises.delete(chantId);
        });
        chantAudioPromises.set(chantId, pending);
      }

      const wav = await pending;
      if (wav) {
        chantAudioCache.set(chantId, wav);
        try {
          fs.mkdirSync(CHANT_CACHE_DIR, { recursive: true });
          fs.writeFileSync(diskCacheFile, wav);
        } catch {
          // ignore read-only fs errors
        }
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.send(wav);
      }

      // 4. Resilient fallback to bundled static MP3 only if live Gemini TTS is unavailable
      const staticCandidates = [
        path.resolve(__dirname, 'public', 'audio', 'instruments', `${chantId}.mp3`),
        path.resolve(__dirname, 'dist', 'audio', 'instruments', `${chantId}.mp3`),
      ];
      for (const candidate of staticCandidates) {
        if (fs.existsSync(candidate)) {
          res.setHeader('Content-Type', 'audio/mpeg');
          res.setHeader('Cache-Control', 'public, max-age=3600');
          return res.sendFile(candidate);
        }
      }

      return res.status(502).json({ error: 'Unable to generate sacred chant audio right now.' });
    } catch (error) {
      console.error('Sacred chant audio error:', error);
      return res.status(500).json({
        error: error instanceof Error ? error.message : 'Unable to generate sacred chant audio.',
      });
    }
  });

  // 6b. Universal Batch Content Translator (Vedic Medicine, Yoga & Mudras, Collections & Dynamic Tab Content)
  const batchTranslationCache = new Map<string, Record<string, Record<string, string>>>();

  app.post('/api/translate-batch', async (req, res) => {
    try {
      const { targetLanguage, namespace, entries } = req.body ?? {};
      if (
        typeof targetLanguage !== 'string' ||
        !SUPPORTED_LANGUAGES[targetLanguage] ||
        targetLanguage === 'en'
      ) {
        return res.status(400).json({ error: 'Select a supported target language.' });
      }
      if (!Array.isArray(entries) || entries.length === 0) {
        return res.json({ translations: {} });
      }

      const safeNs =
        typeof namespace === 'string' ? namespace.slice(0, 40) : 'content';
      const safeEntries = entries
        .slice(0, 20)
        .filter(
          (e: unknown): e is { id: string; fields: Record<string, string> } =>
            Boolean(e) &&
            typeof (e as { id?: unknown }).id === 'string' &&
            typeof (e as { fields?: unknown }).fields === 'object' &&
            (e as { fields?: unknown }).fields !== null
        )
        .map((e) => {
          const cleanFields: Record<string, string> = {};
          for (const [k, v] of Object.entries(e.fields)) {
            if (typeof v === 'string' && v.trim().length > 0) {
              cleanFields[k.slice(0, 40)] = v.slice(0, 3000);
            }
          }
          return { id: e.id.slice(0, 80), fields: cleanFields };
        })
        .filter((e) => Object.keys(e.fields).length > 0);

      if (safeEntries.length === 0) {
        return res.json({ translations: {} });
      }

      const digest = crypto
        .createHash('sha1')
        .update(JSON.stringify(safeEntries))
        .digest('hex')
        .slice(0, 16);
      const cacheKey = `${safeNs}::${targetLanguage}::${digest}`;
      const cached = batchTranslationCache.get(cacheKey);
      if (cached) {
        return res.json({ translations: cached });
      }

      const langInfo = SUPPORTED_LANGUAGES[targetLanguage];
      const langRule = LANGUAGE_TRANSLATION_RULES[targetLanguage] || '';
      const ai = getGeminiClient();

      // Chunk entries by count (max 5) and char budget (max 1,600 chars) and translate via semaphore-bounded Flash Lite
      const subChunks: Array<typeof safeEntries> = [];
      let curChunk: typeof safeEntries = [];
      let curChars = 0;
      for (const entry of safeEntries) {
        const entryChars = JSON.stringify(entry.fields).length;
        if (curChunk.length >= 5 || (curChunk.length > 0 && curChars + entryChars > 1600)) {
          subChunks.push(curChunk);
          curChunk = [];
          curChars = 0;
        }
        curChunk.push(entry);
        curChars += entryChars;
      }
      if (curChunk.length > 0) subChunks.push(curChunk);

      const outMap: Record<string, Record<string, string>> = {};
      let firstBatchErr: unknown = null;
      await runWithConcurrency(subChunks, 2, async (sub) => {
        const prompt = [
          `Translate every string value in "fields" into natural ${langInfo.name} (${langInfo.nativeScript}).`,
          langRule,
          'Keep exact "id" and field keys, preserve " ||| " separators, leave NO English sentences. Return JSON: {"items":[{"id":"...","fields":{...}}]}.',
          JSON.stringify(sub),
        ].join('\n');

        try {
          const response = await withTranslationSlot(() =>
            generateContentWithFallback(
              ai,
              prompt,
              { responseMimeType: 'application/json' },
              { preferLite: true, timeoutMs: 38000, maxAttempts: 2 }
            )
          );

          const rawText = (response.text ?? '').trim();
          if (!rawText) return;

          const parsed = JSON.parse(extractCleanJson(rawText)) as {
            items?: Array<{ id?: string; fields?: Record<string, unknown> }>;
          };

          if (Array.isArray(parsed.items)) {
            for (const item of parsed.items) {
              if (item && typeof item.id === 'string' && item.fields && typeof item.fields === 'object') {
                const cleaned: Record<string, string> = {};
                for (const [k, v] of Object.entries(item.fields)) {
                  if (typeof v === 'string') cleaned[k] = v;
                }
                outMap[item.id] = cleaned;
              }
            }
          }
        } catch (err) {
          if (!firstBatchErr) firstBatchErr = err;
        }
      });

      if (Object.keys(outMap).length === 0 && firstBatchErr) {
        throw firstBatchErr;
      }

      if (batchTranslationCache.size > 200) {
        const firstKey = batchTranslationCache.keys().next().value;
        if (firstKey) batchTranslationCache.delete(firstKey);
      }
      batchTranslationCache.set(cacheKey, outMap);

      return res.json({ translations: outMap });
    } catch (error) {
      const status = getHttpStatusForError(error);
      if (status === 429) {
        console.warn('Batch translation API quota limit reached (429).');
      } else {
        console.error('Batch translation API error:', error);
      }
      return res.status(status).json({
        error: formatApiError(error, 'Unable to translate section content right now.'),
      });
    }
  });

  // 6b-2. Complete Webpage DOM String Array Translator (Fast Flash Lite + Parallel Sub-Chunks + Per-String Server Cache)
  const stringTranslationCache = new Map<string, string>();

  app.post('/api/translate-strings', async (req, res) => {
    try {
      const { targetLanguage, strings } = req.body ?? {};
      if (
        typeof targetLanguage !== 'string' ||
        !SUPPORTED_LANGUAGES[targetLanguage] ||
        targetLanguage === 'en'
      ) {
        return res.status(400).json({ error: 'Select a supported target language.' });
      }
      if (!Array.isArray(strings) || strings.length === 0) {
        return res.json({ translations: {} });
      }

      const uniqueInput: string[] = [];
      const seen = new Set<string>();
      for (const raw of strings) {
        if (typeof raw !== 'string') continue;
        const cleaned = raw.trim().slice(0, 2400);
        if (!cleaned || seen.has(cleaned)) continue;
        seen.add(cleaned);
        uniqueInput.push(cleaned);
        if (uniqueInput.length >= 80) break;
      }

      if (uniqueInput.length === 0) {
        return res.json({ translations: {} });
      }

      const resultMap: Record<string, string> = {};
      const missing: Array<{ i: number; s: string }> = [];

      for (const text of uniqueInput) {
        const key = `${targetLanguage}::${text}`;
        const hit = stringTranslationCache.get(key);
        if (hit !== undefined) {
          resultMap[text] = hit;
        } else {
          missing.push({ i: missing.length, s: text });
        }
      }

      if (missing.length === 0) {
        return res.json({ translations: resultMap });
      }

      const langInfo = SUPPORTED_LANGUAGES[targetLanguage];
      const langRule = LANGUAGE_TRANSLATION_RULES[targetLanguage] || '';
      const ai = getGeminiClient();

      // Split into compact fast sub-chunks (max 14 strings / 1,400 chars) bounded by server translation semaphore
      const subChunks: Array<Array<{ i: number; s: string }>> = [];
      let curSub: Array<{ i: number; s: string }> = [];
      let curSubChars = 0;
      for (const item of missing) {
        if (curSub.length >= 14 || (curSub.length > 0 && curSubChars + item.s.length > 1400)) {
          subChunks.push(curSub);
          curSub = [];
          curSubChars = 0;
        }
        curSub.push(item);
        curSubChars += item.s.length;
      }
      if (curSub.length > 0) subChunks.push(curSub);

      const translateSubChunk = async (
        sub: Array<{ i: number; s: string }>,
        allowSplitOnTimeout: boolean
      ): Promise<void> => {
        const prompt = [
          `Translate every item into natural ${langInfo.name} (${langInfo.nativeScript}) for a Sanātana Dharma devotional app.`,
          langRule,
          'Rules: Return exact index "i" for every item. Translate 100% into native script (keep @OnlyDevotional9, AI, BPM, PWA, numerals). Keep short button labels concise. Convert any Sanskrit/Devanagari words strictly into target native script.',
          JSON.stringify(sub),
        ].join('\n');

        try {
          const response = await withTranslationSlot(() =>
            generateContentWithFallback(
              ai,
              prompt,
              {
                responseMimeType: 'application/json',
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    items: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          i: { type: Type.INTEGER },
                          t: { type: Type.STRING },
                        },
                        required: ['i', 't'],
                      },
                    },
                  },
                  required: ['items'],
                },
              },
              { preferLite: true, timeoutMs: 32000, maxAttempts: 2 }
            )
          );

          const rawText = (response.text ?? '').trim();
          if (!rawText) return;

          const parsed = JSON.parse(extractCleanJson(rawText)) as {
            items?: Array<{ i?: number; t?: string }>;
          };

          if (Array.isArray(parsed.items)) {
            for (const item of parsed.items) {
              if (
                item &&
                typeof item.i === 'number' &&
                typeof item.t === 'string' &&
                item.t.trim().length > 0 &&
                missing[item.i]
              ) {
                const sourceText = missing[item.i].s;
                const translatedText = item.t.trim();
                resultMap[sourceText] = translatedText;

                if (stringTranslationCache.size > 12000) {
                  const oldest = stringTranslationCache.keys().next().value;
                  if (oldest) stringTranslationCache.delete(oldest);
                }
                stringTranslationCache.set(`${targetLanguage}::${sourceText}`, translatedText);
              }
            }
          }
        } catch (err) {
          const errMsg = err instanceof Error ? err.message : String(err ?? '');
          const isTimeout = /DEADLINE_EXCEEDED|TIMED_OUT|timed out/i.test(errMsg);
          if (allowSplitOnTimeout && isTimeout && sub.length > 4) {
            const mid = Math.ceil(sub.length / 2);
            await translateSubChunk(sub.slice(0, mid), false);
            await translateSubChunk(sub.slice(mid), false);
            return;
          }
          if (!firstSubError) firstSubError = err;
        }
      };

      let firstSubError: unknown = null;
      await runWithConcurrency(subChunks, 2, async (sub) => {
        await translateSubChunk(sub, true);
      });

      if (Object.keys(resultMap).length === 0 && firstSubError) {
        throw firstSubError;
      }

      return res.json({ translations: resultMap });
    } catch (error) {
      const status = getHttpStatusForError(error);
      if (status === 429 || status === 503) {
        console.warn(`Webpage string translation temporarily unavailable (${status}).`);
      } else {
        console.error('Webpage string translation API error:', error);
      }
      return res.status(status).json({
        error: formatApiError(error, 'Unable to translate webpage text right now.'),
      });
    }
  });

  // 6c. Multilingual Enhanced Text-to-Speech Reading Endpoint (Soft Woman, Soft Man & Authentic Kids Voice Design via Gemini 3.8 TTS)
  const ttsAudioCache = new Map<string, { wav: Buffer; mode: string }>();
  const ttsModelCooldownUntil = new Map<string, number>();
  const TTS_QUOTA_COOLDOWN_MS = 15 * 60 * 1000;

  interface TtsVoiceProfileSpec {
    id: string;
    model: 'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts';
    fallbackModel: 'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts';
    prebuiltVoice: 'Kore' | 'Charon' | 'Zephyr' | 'Puck' | 'Fenrir';
    useVoiceDesignFirst?: boolean;
    personaStyle: string;
  }

  const TTS_VOICE_PROFILES: Record<string, TtsVoiceProfileSpec> = {
    'soft-woman': {
      id: 'soft-woman',
      model: 'gemini-3.8-flash-lite-tts',
      fallbackModel: 'gemini-3.8-flash-tts',
      prebuiltVoice: 'Kore',
      personaStyle:
        'Meera — gentle, warm, soft-spoken Indian woman voice with serene tender calm, velvety clear diction, unhurried soothing cadence, and heartfelt devotional warmth',
    },
    'soft-man': {
      id: 'soft-man',
      model: 'gemini-3.8-flash-lite-tts',
      fallbackModel: 'gemini-3.8-flash-tts',
      prebuiltVoice: 'Charon',
      personaStyle:
        'Raghav — gentle, soft-spoken Indian man voice with calm mellow baritone, peaceful soothing warmth, crisp natural articulation, and unhurried reverent composure',
    },
    'vedic-acharya': {
      id: 'vedic-acharya',
      model: 'gemini-3.8-flash-tts',
      fallbackModel: 'gemini-3.8-flash-lite-tts',
      prebuiltVoice: 'Fenrir',
      personaStyle:
        'Acharya — deep, resonant, dignified traditional Indian Vedic pandit and temple priest baritone with authoritative Shuddha Sanskrit articulation, steady meditative breath, and sacred temple poise',
    },
    'temple-devi': {
      id: 'temple-devi',
      model: 'gemini-3.8-flash-tts',
      fallbackModel: 'gemini-3.8-flash-lite-tts',
      prebuiltVoice: 'Zephyr',
      personaStyle:
        'Gayatri — luminous, crystal-clear classical South and North Indian female temple vocalist speaking and chanting with pure serene grace, crisp vowel purity, and devotional radiance',
    },
    'elder-guru': {
      id: 'elder-guru',
      model: 'gemini-3.8-flash-tts',
      fallbackModel: 'gemini-3.8-flash-lite-tts',
      prebuiltVoice: 'Charon',
      personaStyle:
        'Swamiji — unhurried, deeply compassionate, wise elder Indian saint and guru voice with warm mellow depth, gentle contemplative pauses, and soothing grandfatherly clarity',
    },
    'bhakti-singer': {
      id: 'bhakti-singer',
      model: 'gemini-3.8-flash-tts',
      fallbackModel: 'gemini-3.8-flash-lite-tts',
      prebuiltVoice: 'Kore',
      personaStyle:
        'Ananya — warm, expressive, lyrical Indian woman devotional storyteller with graceful rhythm, joyful bhakti warmth, and crystal-clear word-by-word pronunciation',
    },
    'yuva-devotee': {
      id: 'yuva-devotee',
      model: 'gemini-3.8-flash-lite-tts',
      fallbackModel: 'gemini-3.8-flash-tts',
      prebuiltVoice: 'Puck',
      personaStyle:
        'Arjun — crisp, clear, articulate young educated Indian male voice with bright steady pacing, exact syllable clarity, and respectful modern Indian English and Indic pronunciation',
    },
    kids: {
      id: 'kids',
      model: 'gemini-3.8-flash-tts',
      fallbackModel: 'gemini-3.8-flash-lite-tts',
      prebuiltVoice: 'Zephyr',
      personaStyle:
        'Bala — sweet, innocent, cheerful 8-year-old Indian child speaking at a slightly slower, unhurried, very clear pace with bright youthful intonation, crisp syllable-by-syllable accuracy, and gentle devotional warmth',
    },
    // Backward-compatible mappings for legacy voice IDs
    Kore: {
      id: 'soft-woman',
      model: 'gemini-3.8-flash-lite-tts',
      fallbackModel: 'gemini-3.8-flash-tts',
      prebuiltVoice: 'Kore',
      personaStyle:
        'Gentle, warm, soft-spoken Indian woman voice with serene tender calm and clear devotional diction',
    },
    Charon: {
      id: 'soft-man',
      model: 'gemini-3.8-flash-lite-tts',
      fallbackModel: 'gemini-3.8-flash-tts',
      prebuiltVoice: 'Charon',
      personaStyle:
        'Gentle, soft-spoken Indian man voice with calm mellow baritone and reverent devotional poise',
    },
    Zephyr: {
      id: 'temple-devi',
      model: 'gemini-3.8-flash-tts',
      fallbackModel: 'gemini-3.8-flash-lite-tts',
      prebuiltVoice: 'Zephyr',
      personaStyle:
        'Luminous, soothing classical Indian female temple voice with crystal-clear devotional phrasing',
    },
    Puck: {
      id: 'yuva-devotee',
      model: 'gemini-3.8-flash-lite-tts',
      fallbackModel: 'gemini-3.8-flash-tts',
      prebuiltVoice: 'Puck',
      personaStyle:
        'Crisp, clear, articulate young Indian male voice with accurate devotional pronunciation',
    },
    Fenrir: {
      id: 'vedic-acharya',
      model: 'gemini-3.8-flash-tts',
      fallbackModel: 'gemini-3.8-flash-lite-tts',
      prebuiltVoice: 'Fenrir',
      personaStyle:
        'Deep, resonant Indian Vedic pandit narrator voice with steady serene pacing',
    },
  };

  const TTS_STYLE_BY_LANGUAGE: Record<string, string> = {
    sa: 'classical Indian Sanskrit Shuddha Uccharana: crystal-clear short and long vowel durations (hrasva and dirgha), crisp aspirated consonants (kh, gh, th, dh, bh, ph), accurate dental versus retroflex stops, full final inherent "a" vowels (never schwa-deleted — pronounce Rama, Shiva, Dharma, Mantra, Namaha completely), gentle authentic visarga resonance (Namaha, Bhuvaha, Svaha) and smooth nasal anusvara, measured Vedic shloka cadence with reverent pauses and zero Western accent',
    hi: 'authentic native Shuddha Hindi pronunciation with clear Devanagari vowels, crisp retroflex and aspirated consonants, and respectful devotional phrasing',
    te: 'authentic native Shuddha Telugu pronunciation with clear Ajanta vowel endings, crisp aspirated consonants, and serene devotional grace',
    ta: 'pure native Senthamizh / devotional Tamil pronunciation with authentic retroflex lha (ழ), crisp syllables, and calm reverent cadence',
    kn: 'authentic native literary Kannada pronunciation with crisp articulation, distinct aspirated consonants, and peaceful devotional rhythm',
    ml: 'pure native Malayalam pronunciation with authentic nasal and retroflex articulation and calm serene devotional tone',
    mr: 'authentic native Marathi pronunciation with crisp retroflex ळ, distinct anusvara, and reverent devotional expression',
    gu: 'pure native Gujarati pronunciation with clear vowels, natural inflection, and calm devotional pacing',
    bn: 'refined native Shuddho Bangla pronunciation with authentic rounded vowels and serene devotional warmth',
    pa: 'pure native Gurmukhi Punjabi pronunciation with authentic tonal clarity and respectful devotional pacing',
    or: 'pure native Odia pronunciation with authentic rounded vowel quality and calm devotional composure',
    as: 'authentic native Assamese pronunciation with gentle melodic pacing',
    ur: 'refined native Urdu pronunciation with authentic articulation and graceful serene cadence',
    en: 'authentic, crystal-clear educated Indian English (en-IN) pronunciation rendering every Sanskrit, Vedic, Deity, Temple, Raga, Vastu, Astrology, and Hindu devotional word with exact Indian phonetics (such as Om, Namaha, Shiva, Vishnu, Krishna, Rama, Venkatesaya, Narasimhaya, Gayatri, Dharma, Shloka, Panchangam, Nakshatra, Vratham, Naivedyam, Kalasha, Shankha, Tattva, Yajna, Jnana) at a calm, unhurried, articulate pace',
  };

  function normalizeTextForSpeech(
    rawText: string,
    langKey: string,
    recitationStyle: 'standard' | 'sanskrit-chant'
  ): string {
    let text = rawText
      .replace(/॥\s*[०-९0-9]+\s*॥/g, '. ')
      .replace(/॥/g, '. ')
      .replace(/।/g, ', ')
      .replace(/[•·▪▸►|]/g, ', ')
      .replace(/[—–]/g, ', ')
      .replace(/[#*_`~]/g, '')
      .replace(/\s*\/\s*/g, ', ');

    if (langKey === 'en' && recitationStyle !== 'sanskrit-chant') {
      text = text
        .replace(/ॐ/g, 'Om')
        .replace(/\bNamah\b/g, 'Namaha')
        .replace(/\bSvah\b/g, 'Svaha')
        .replace(/\bBhuvah\b/g, 'Bhuvaha');
    }

    return text
      .replace(/\s*([.,!?])\s*/g, '$1 ')
      .replace(/,\s*,+/g, ', ')
      .replace(/\.\s*\.+/g, '. ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1400);
  }

  app.post('/api/tts', async (req, res) => {
    try {
      const { text, language, voiceName, recitationStyle } = req.body ?? {};
      const langKey =
        typeof language === 'string' && SUPPORTED_LANGUAGES[language] ? language : 'en';
      const langInfo = SUPPORTED_LANGUAGES[langKey];
      const hasDevanagari = typeof text === 'string' && /[\u0900-\u097F]/.test(text);
      const safeStyle: 'standard' | 'sanskrit-chant' =
        recitationStyle === 'sanskrit-chant' || langKey === 'sa'
          ? 'sanskrit-chant'
          : 'standard';

      let cleanText =
        typeof text === 'string'
          ? normalizeTextForSpeech(text, langKey, safeStyle)
          : '';
      if (cleanText.length < 2) {
        return res.status(400).json({ error: 'Text is required for reading aloud.' });
      }

      // Guarantee the spoken text is actually in the selected language's native script before synthesizing!
      if (
        langKey !== 'en' &&
        safeStyle !== 'sanskrit-chant' &&
        needsTranslationToTargetLang(cleanText, langKey)
      ) {
        const strCacheKey = `${langKey}::${cleanText}`;
        const cachedTranslated = stringTranslationCache.get(strCacheKey);
        if (cachedTranslated) {
          cleanText = normalizeTextForSpeech(cachedTranslated, langKey, safeStyle);
        } else {
          try {
            const textAi = getGeminiClient();
            const langRule = LANGUAGE_TRANSLATION_RULES[langKey] || '';
            const trRes = await generateContentWithFallback(
              textAi,
              [
                `Translate the following devotional text accurately and naturally into spoken ${langInfo.name} (${langInfo.nativeScript}) so it reads smoothly aloud. Return ONLY the translated text in ${langInfo.nativeScript} script with no notes or quotes.`,
                langRule,
                cleanText,
              ].join('\n'),
              {},
              { preferLite: true, timeoutMs: 14000, maxAttempts: 1 }
            );
            const translatedOut = (trRes.text ?? '').trim();
            if (translatedOut.length >= 2) {
              if (stringTranslationCache.size > 12000) {
                const oldest = stringTranslationCache.keys().next().value;
                if (oldest) stringTranslationCache.delete(oldest);
              }
              stringTranslationCache.set(strCacheKey, translatedOut);
              cleanText = normalizeTextForSpeech(translatedOut, langKey, safeStyle);
            }
          } catch {
            // Proceed with original text if translation service is momentarily unavailable
          }
        }
      }

      const defaultProfileKey = safeStyle === 'sanskrit-chant' ? 'vedic-acharya' : 'soft-woman';
      const profile =
        (typeof voiceName === 'string' && TTS_VOICE_PROFILES[voiceName]) ||
        TTS_VOICE_PROFILES[defaultProfileKey];

      const cacheKey = crypto
        .createHash('sha1')
        .update(`v3::${langKey}::${profile.id}::${safeStyle}::${cleanText}`)
        .digest('hex');

      const cached = ttsAudioCache.get(cacheKey);
      if (cached) {
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('X-TTS-Voice-Mode', cached.mode);
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.send(cached.wav);
      }

      const baseLangStyle =
        TTS_STYLE_BY_LANGUAGE[langKey] ||
        `clear reading in ${langInfo.name} (${langInfo.nativeScript}) with authentic native pronunciation and natural gentle pacing`;

      const styleInstruction =
        safeStyle === 'sanskrit-chant'
          ? `${profile.personaStyle}. Recite strictly in authentic Indian Sanskrit chanting style (${
              langKey === 'sa' || hasDevanagari
                ? TTS_STYLE_BY_LANGUAGE.sa
                : `${TTS_STYLE_BY_LANGUAGE.sa}; reading the sacred Sanskrit mantra written in ${langInfo.name} (${langInfo.nativeScript}) script`
            }). Pronounce every Sanskrit syllable and word verbatim with complete phonetic precision — never Anglicize, rush, slur, skip, or add any words.`
          : `${profile.personaStyle}. Strictly speak in ${langInfo.name} (${langInfo.nativeScript}) with ${baseLangStyle}. Read every single word accurately and verbatim with crisp syllable clarity, natural breathing pauses, and zero skipping, slurring, or mispronunciation.`;

      const ttsAi = getGeminiClient('v1beta');

      const synthesizeAttempt = async (
        ttsModel: 'gemini-3.8-flash-lite-tts' | 'gemini-3.8-flash-tts'
      ) =>
        ttsAi.models.generateContent({
          model: ttsModel,
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: cleanText,
                  speechMetadata: {
                    style: styleInstruction,
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: profile.prebuiltVoice },
              },
            },
          },
        });

      const candidateModels = Array.from(
        new Set([profile.model, profile.fallbackModel])
      ).filter((m) => (ttsModelCooldownUntil.get(m) ?? 0) <= Date.now());

      if (candidateModels.length === 0) {
        return res.status(429).json({
          error:
            'Daily free-tier AI voice quota reached. Continuing seamlessly with device voice.',
          quotaExhausted: true,
          fallback: 'device',
        });
      }

      let response;
      const usedMode = profile.id === 'kids' ? 'kids-zephyr' : 'prebuilt';
      let lastErr: unknown = null;
      for (const ttsModel of candidateModels) {
        if ((ttsModelCooldownUntil.get(ttsModel) ?? 0) > Date.now()) {
          continue;
        }
        try {
          const resCandidate = await withTimeout(
            synthesizeAttempt(ttsModel),
            24000,
            ttsModel
          );
          const candidateAudio =
            resCandidate.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
          if (candidateAudio) {
            response = resCandidate;
            break;
          }
        } catch (err) {
          lastErr = err;
          if (getHttpStatusForError(err) === 429) {
            ttsModelCooldownUntil.set(ttsModel, Date.now() + TTS_QUOTA_COOLDOWN_MS);
            console.warn(`TTS model ${ttsModel} hit daily/rate quota (429); cooling down.`);
            continue;
          }
          continue;
        }
      }

      if (!response) {
        throw lastErr ?? new Error('Unable to synthesize reading audio.');
      }

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        return res.status(502).json({ error: 'Unable to synthesize reading audio.' });
      }

      const wavBuffer = Buffer.from(base64Audio, 'base64');
      if (ttsAudioCache.size > 140) {
        const firstKey = ttsAudioCache.keys().next().value;
        if (firstKey) ttsAudioCache.delete(firstKey);
      }
      ttsAudioCache.set(cacheKey, { wav: wavBuffer, mode: usedMode });

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('X-TTS-Voice-Mode', usedMode);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.send(wavBuffer);
    } catch (error) {
      const status = getHttpStatusForError(error);
      if (status === 429) {
        console.warn('Multilingual TTS quota reached (429); falling back to device voice.');
        return res.status(429).json({
          error: formatApiError(
            error,
            'Daily AI voice quota reached. Continuing seamlessly with device voice.'
          ),
          quotaExhausted: true,
          fallback: 'device',
        });
      }
      console.error('Multilingual TTS error:', error);
      return res.status(status).json({
        error: formatApiError(error, 'Unable to read text aloud right now.'),
      });
    }
  });

  // 6d. Daily Spiritual Guidance Snippet per Rasi (based on current Nakshatra & Tithi)
  const rasiGuidanceCache = new Map<
    string,
    { guidance: string; practice: string; affirmation: string }
  >();

  app.post('/api/rasi-guidance', async (req, res) => {
    try {
      const {
        dateKey,
        rasiId,
        rasiName,
        vedicRasiName,
        rulingGraha,
        deity,
        nakshatra,
        nakshatraDeity,
        tithi,
        paksha,
        vara,
        transitHouse,
        targetLanguage,
        forceRefresh,
      } = req.body ?? {};

      if (
        typeof rasiId !== 'string' ||
        rasiId.trim().length === 0 ||
        typeof nakshatra !== 'string' ||
        nakshatra.trim().length === 0 ||
        typeof tithi !== 'string' ||
        tithi.trim().length === 0
      ) {
        return res.status(400).json({
          error: 'Rasi, Nakshatra, and Tithi are required to fetch daily spiritual guidance.',
        });
      }

      const langKey =
        typeof targetLanguage === 'string' && SUPPORTED_LANGUAGES[targetLanguage]
          ? targetLanguage
          : 'en';
      const langInfo = SUPPORTED_LANGUAGES[langKey];

      const safeDate =
        typeof dateKey === 'string' && dateKey.trim().length > 0
          ? dateKey.trim().slice(0, 20)
          : new Date().toISOString().slice(0, 10);
      const safeRasiId = rasiId.trim().slice(0, 32);
      const safeRasiName =
        typeof rasiName === 'string' && rasiName.trim().length > 0
          ? rasiName.trim().slice(0, 60)
          : safeRasiId;
      const safeVedicRasi =
        typeof vedicRasiName === 'string' && vedicRasiName.trim().length > 0
          ? vedicRasiName.trim().slice(0, 40)
          : safeRasiId;
      const safeNakshatra = nakshatra.trim().slice(0, 60);
      const safeTithi = tithi.trim().slice(0, 60);
      const safePaksha =
        typeof paksha === 'string' ? paksha.trim().slice(0, 40) : '';
      const safeVara =
        typeof vara === 'string' ? vara.trim().slice(0, 60) : '';
      const safeGraha =
        typeof rulingGraha === 'string' ? rulingGraha.trim().slice(0, 60) : '';
      const safeDeity =
        typeof deity === 'string' ? deity.trim().slice(0, 80) : '';
      const safeNakDeity =
        typeof nakshatraDeity === 'string' ? nakshatraDeity.trim().slice(0, 80) : '';
      const safeHouse = Number.isFinite(Number(transitHouse))
        ? Math.max(1, Math.min(12, Math.round(Number(transitHouse))))
        : 1;

      const cacheKey = `${safeDate}::${safeRasiId}::${safeNakshatra}::${safeTithi}::${langKey}`;
      if (!forceRefresh) {
        const cached = rasiGuidanceCache.get(cacheKey);
        if (cached) {
          return res.json(cached);
        }
      }

      const ai = getGeminiClient();
      const prompt = [
        `Target Language: ${langInfo.name} (${langInfo.nativeScript}).`,
        'You are a serene, learned Sanātana Dharma Jyotisha & spiritual guide offering a brief, uplifting daily spiritual reflection for a devotee.',
        `Write ALL fields naturally and gracefully in ${langInfo.name} (${langInfo.nativeScript}).`,
        `When referring to the zodiac sign, use the exact localized sign name "${safeRasiName}".`,
        '',
        'Daily Vedic Panchangam Context:',
        `- Date: ${safeDate}`,
        `- Rasi (Moon Sign): ${safeRasiName} (Vedic: ${safeVedicRasi}, Ruling Graha: ${safeGraha}, Associated Deity: ${safeDeity})`,
        `- Current Nakshatra: ${safeNakshatra}${safeNakDeity ? ` (Presiding Deity: ${safeNakDeity})` : ''}`,
        `- Current Tithi: ${safePaksha ? `${safePaksha} ` : ''}${safeTithi}`,
        safeVara ? `- Vara (Day): ${safeVara}` : '',
        `- Chandra Gochara Transit House from Janma Rasi: House ${safeHouse}`,
        '',
        'Return valid JSON with:',
        '- guidance: A brief, soulful 2 to 3 sentence daily spiritual guidance snippet specifically connecting how today’s Nakshatra and Tithi energies harmonize with this Rasi. Warm, grounded, reverent, never fatalistic.',
        '- practice: One concise actionable sacred practice for today (e.g., lighting a lamp, specific mindfulness, seva, or brief mantra reflection) suited to this Tithi and Nakshatra (max 140 chars).',
        '- affirmation: One brief, calming Vedic spiritual blessing or sankalpa line (max 100 chars).',
      ]
        .filter(Boolean)
        .join('\n');

      const response = await generateContentWithFallback(
        ai,
        prompt,
        {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              guidance: {
                type: Type.STRING,
                description:
                  'Brief 2-3 sentence daily spiritual guidance tailored to the Rasi, Nakshatra, and Tithi in the target language.',
              },
              practice: {
                type: Type.STRING,
                description:
                  'One concise daily devotional practice suited to the current Nakshatra and Tithi in the target language.',
              },
              affirmation: {
                type: Type.STRING,
                description:
                  'One short serene spiritual blessing or affirmation in the target language.',
              },
            },
            required: ['guidance', 'practice', 'affirmation'],
          },
        },
        { preferLite: true }
      );

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        return res
          .status(502)
          .json({ error: 'Empty spiritual guidance response from AI service.' });
      }

      const parsed = JSON.parse(extractCleanJson(rawText)) as {
        guidance?: unknown;
        practice?: unknown;
        affirmation?: unknown;
      };

      const guidance =
        typeof parsed.guidance === 'string' ? parsed.guidance.trim() : '';
      const practice =
        typeof parsed.practice === 'string' ? parsed.practice.trim() : '';
      const affirmation =
        typeof parsed.affirmation === 'string' ? parsed.affirmation.trim() : '';

      if (!guidance) {
        return res
          .status(502)
          .json({ error: 'Malformed spiritual guidance response.' });
      }

      const payload = { guidance, practice, affirmation };
      if (rasiGuidanceCache.size > 360) {
        const firstKey = rasiGuidanceCache.keys().next().value;
        if (firstKey) rasiGuidanceCache.delete(firstKey);
      }
      rasiGuidanceCache.set(cacheKey, payload);

      return res.json(payload);
    } catch (error) {
      const status = getHttpStatusForError(error);
      if (status === 429) {
        console.warn('Daily Rasi Spiritual Guidance quota limit reached (429).');
      } else {
        console.error('Daily Rasi Spiritual Guidance error:', error);
      }
      return res.status(status).json({
        error: formatApiError(
          error,
          'Unable to fetch daily spiritual guidance right now.'
        ),
      });
    }
  });

  // 7. Safe External Audio Asset Proxy (enables CORS-free loading of external HTTPS instrument recordings)
  const BLOCKED_HOST_RE =
    /^(localhost|127\.|10\.|0\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?|\[?fe80:|\[?fc00:|\[?fd00:|.*\.local$|.*\.internal$)/i;

  app.get('/api/audio/proxy', async (req, res) => {
    try {
      const rawUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
      if (!rawUrl || rawUrl.length > 2048) {
        return res.status(400).json({ error: 'Valid external audio URL is required.' });
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(rawUrl);
      } catch {
        return res.status(400).json({ error: 'Malformed external audio URL.' });
      }

      if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
        return res.status(400).json({ error: 'Only HTTP/HTTPS audio URLs are supported.' });
      }
      if (BLOCKED_HOST_RE.test(parsedUrl.hostname)) {
        return res.status(403).json({ error: 'Private or local network hosts are not allowed.' });
      }

      const upstream = await fetch(parsedUrl.toString(), {
        headers: {
          'User-Agent': 'OnlyDevotional9/1.0 (devotional audio loader)',
          Accept: 'audio/*, application/ogg, application/json;q=0.9, */*;q=0.5',
        },
        redirect: 'follow',
      });

      if (!upstream.ok) {
        return res
          .status(upstream.status)
          .json({ error: `External audio host returned HTTP ${upstream.status}.` });
      }

      const contentLength = Number(upstream.headers.get('content-length') || 0);
      const maxBytes = 25 * 1024 * 1024; // 25 MB safety cap
      if (contentLength > maxBytes) {
        return res.status(413).json({ error: 'External audio file exceeds the 25 MB limit.' });
      }

      const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
      const arr = await upstream.arrayBuffer();
      if (arr.byteLength > maxBytes) {
        return res.status(413).json({ error: 'External audio file exceeds the 25 MB limit.' });
      }

      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.send(Buffer.from(arr));
    } catch (error) {
      console.error('External audio proxy error:', error);
      return res.status(502).json({
        error:
          error instanceof Error
            ? error.message
            : 'Unable to fetch external audio recording.',
      });
    }
  });

  // 8. Temple Live Weather Forecast Route (Google Maps Platform Weather API primary, with live Open-Meteo fallback)
  interface NormalizedWeatherPayload {
    source: 'google-weather' | 'open-meteo';
    timeZone: string;
    current: {
      temperatureC: number;
      feelsLikeC: number;
      conditionText: string;
      conditionType: string;
      iconUri: string | null;
      humidityPercent: number | null;
      windKph: number | null;
      precipitationProbPercent: number | null;
      uvIndex: number | null;
      isDaytime: boolean;
    };
    daily: Array<{
      dateIso: string;
      conditionText: string;
      conditionType: string;
      iconUri: string | null;
      maxTempC: number;
      minTempC: number;
      rainProbPercent: number | null;
      sunriseIso: string | null;
      sunsetIso: string | null;
    }>;
  }

  const weatherCache = new Map<string, { expiresAt: number; data: NormalizedWeatherPayload }>();

  function mapWmoWeatherCode(code: number): { text: string; type: string } {
    if (code === 0) return { text: 'Clear Sky', type: 'CLEAR' };
    if (code === 1) return { text: 'Mostly Clear', type: 'MOSTLY_CLEAR' };
    if (code === 2) return { text: 'Partly Cloudy', type: 'PARTLY_CLOUDY' };
    if (code === 3) return { text: 'Overcast', type: 'CLOUDY' };
    if (code === 45 || code === 48) return { text: 'Mist & Fog', type: 'FOG' };
    if (code >= 51 && code <= 57) return { text: 'Light Drizzle', type: 'LIGHT_RAIN' };
    if (code >= 61 && code <= 65) return { text: 'Rain Showers', type: 'RAIN' };
    if (code >= 66 && code <= 67) return { text: 'Freezing Rain', type: 'RAIN' };
    if (code >= 71 && code <= 77) return { text: 'Mountain Snow', type: 'SNOW' };
    if (code >= 80 && code <= 82) return { text: 'Scattered Showers', type: 'RAIN' };
    if (code >= 85 && code <= 86) return { text: 'Snow Showers', type: 'SNOW' };
    if (code >= 95 && code <= 99) return { text: 'Thunderstorm', type: 'THUNDERSTORM' };
    return { text: 'Fair Weather', type: 'PARTLY_CLOUDY' };
  }

  app.get('/api/weather', async (req, res) => {
    try {
      const lat = Number(req.query.lat);
      const lng = Number(req.query.lng);
      if (
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        lat < -90 ||
        lat > 90 ||
        lng < -180 ||
        lng > 180
      ) {
        return res.status(400).json({ error: 'Valid latitude and longitude coordinates are required.' });
      }

      const cacheKey = `${lat.toFixed(2)},${lng.toFixed(2)}`;
      const cached = weatherCache.get(cacheKey);
      if (cached && cached.expiresAt > Date.now()) {
        return res.json(cached.data);
      }

      const mapsApiKey = (
        process.env.VITE_GOOGLE_MAPS_API_KEY ||
        process.env.GOOGLE_MAPS_API_KEY ||
        ''
      ).trim();

      let payload: NormalizedWeatherPayload | null = null;

      // Primary: Google Maps Platform Weather API (currentConditions + 5-day daily forecast)
      if (mapsApiKey) {
        try {
          const currentUrl = new URL('https://weather.googleapis.com/v1/currentConditions:lookup');
          currentUrl.searchParams.set('key', mapsApiKey);
          currentUrl.searchParams.set('location.latitude', String(lat));
          currentUrl.searchParams.set('location.longitude', String(lng));
          currentUrl.searchParams.set('unitsSystem', 'METRIC');

          const dailyUrl = new URL('https://weather.googleapis.com/v1/forecast/days:lookup');
          dailyUrl.searchParams.set('key', mapsApiKey);
          dailyUrl.searchParams.set('location.latitude', String(lat));
          dailyUrl.searchParams.set('location.longitude', String(lng));
          dailyUrl.searchParams.set('days', '5');
          dailyUrl.searchParams.set('pageSize', '5');
          dailyUrl.searchParams.set('unitsSystem', 'METRIC');

          const gmpHeaders = {
            'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
          };

          const [currResp, dailyResp] = await Promise.all([
            fetch(currentUrl.toString(), { headers: gmpHeaders }),
            fetch(dailyUrl.toString(), { headers: gmpHeaders }),
          ]);

          if (currResp.status === 429 || dailyResp.status === 429) {
            return res.status(429).json({
              error: 'RESOURCE_EXHAUSTED: Google Maps Platform Weather API quota reached.',
              quotaExceeded: true,
            });
          }

          if (currResp.ok && dailyResp.ok) {
            const currJson = (await currResp.json()) as {
              timeZone?: { id?: string };
              isDaytime?: boolean;
              weatherCondition?: {
                iconBaseUri?: string;
                description?: { text?: string };
                type?: string;
              };
              temperature?: { degrees?: number };
              feelsLikeTemperature?: { degrees?: number };
              relativeHumidity?: number;
              uvIndex?: number;
              precipitation?: { probability?: { percent?: number } };
              wind?: { speed?: { value?: number } };
            };
            const dailyJson = (await dailyResp.json()) as {
              timeZone?: { id?: string };
              forecastDays?: Array<{
                displayDate?: { year?: number; month?: number; day?: number };
                daytimeForecast?: {
                  weatherCondition?: {
                    iconBaseUri?: string;
                    description?: { text?: string };
                    type?: string;
                  };
                  precipitation?: { probability?: { percent?: number } };
                };
                maxTemperature?: { degrees?: number };
                minTemperature?: { degrees?: number };
                sunEvents?: { sunriseTime?: string; sunsetTime?: string };
              }>;
            };

            const currIconBase = currJson.weatherCondition?.iconBaseUri;
            payload = {
              source: 'google-weather',
              timeZone: currJson.timeZone?.id || dailyJson.timeZone?.id || 'Asia/Kolkata',
              current: {
                temperatureC: Number(currJson.temperature?.degrees ?? 0),
                feelsLikeC: Number(
                  currJson.feelsLikeTemperature?.degrees ?? currJson.temperature?.degrees ?? 0
                ),
                conditionText: currJson.weatherCondition?.description?.text || 'Clear',
                conditionType: currJson.weatherCondition?.type || 'CLEAR',
                iconUri: currIconBase ? `${currIconBase}.svg` : null,
                humidityPercent:
                  typeof currJson.relativeHumidity === 'number' ? currJson.relativeHumidity : null,
                windKph:
                  typeof currJson.wind?.speed?.value === 'number'
                    ? Math.round(currJson.wind.speed.value)
                    : null,
                precipitationProbPercent:
                  typeof currJson.precipitation?.probability?.percent === 'number'
                    ? currJson.precipitation.probability.percent
                    : null,
                uvIndex: typeof currJson.uvIndex === 'number' ? currJson.uvIndex : null,
                isDaytime: currJson.isDaytime !== false,
              },
              daily: (dailyJson.forecastDays ?? []).slice(0, 5).map((d) => {
                const yr = d.displayDate?.year ?? new Date().getFullYear();
                const mo = String(d.displayDate?.month ?? 1).padStart(2, '0');
                const dy = String(d.displayDate?.day ?? 1).padStart(2, '0');
                const dayIconBase = d.daytimeForecast?.weatherCondition?.iconBaseUri;
                return {
                  dateIso: `${yr}-${mo}-${dy}`,
                  conditionText:
                    d.daytimeForecast?.weatherCondition?.description?.text || 'Fair',
                  conditionType: d.daytimeForecast?.weatherCondition?.type || 'CLEAR',
                  iconUri: dayIconBase ? `${dayIconBase}.svg` : null,
                  maxTempC: Number(d.maxTemperature?.degrees ?? 0),
                  minTempC: Number(d.minTemperature?.degrees ?? 0),
                  rainProbPercent:
                    typeof d.daytimeForecast?.precipitation?.probability?.percent === 'number'
                      ? d.daytimeForecast.precipitation.probability.percent
                      : null,
                  sunriseIso: d.sunEvents?.sunriseTime ?? null,
                  sunsetIso: d.sunEvents?.sunsetTime ?? null,
                };
              }),
            };
          }
        } catch (gmpErr) {
          console.warn('GMP Weather API fallback triggered:', gmpErr);
        }
      }

      // Live Meteorological Fallback (Open-Meteo) when GMP Weather API is unavailable on key
      if (!payload) {
        const omUrl = new URL('https://api.open-meteo.com/v1/forecast');
        omUrl.searchParams.set('latitude', String(lat));
        omUrl.searchParams.set('longitude', String(lng));
        omUrl.searchParams.set(
          'current',
          'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation_probability,weather_code,wind_speed_10m'
        );
        omUrl.searchParams.set(
          'daily',
          'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max'
        );
        omUrl.searchParams.set('forecast_days', '5');
        omUrl.searchParams.set('timezone', 'auto');

        const omResp = await fetch(omUrl.toString());
        if (!omResp.ok) {
          return res.status(502).json({ error: 'Live weather service is momentarily unavailable.' });
        }
        const omJson = (await omResp.json()) as {
          timezone?: string;
          current?: {
            temperature_2m?: number;
            apparent_temperature?: number;
            relative_humidity_2m?: number;
            wind_speed_10m?: number;
            precipitation_probability?: number;
            weather_code?: number;
            is_day?: number;
          };
          daily?: {
            time?: string[];
            weather_code?: number[];
            temperature_2m_max?: number[];
            temperature_2m_min?: number[];
            precipitation_probability_max?: number[];
            sunrise?: string[];
            sunset?: string[];
          };
        };

        const currMapped = mapWmoWeatherCode(Number(omJson.current?.weather_code ?? 0));
        const times = omJson.daily?.time ?? [];
        payload = {
          source: 'open-meteo',
          timeZone: omJson.timezone || 'Asia/Kolkata',
          current: {
            temperatureC: Number(omJson.current?.temperature_2m ?? 0),
            feelsLikeC: Number(
              omJson.current?.apparent_temperature ?? omJson.current?.temperature_2m ?? 0
            ),
            conditionText: currMapped.text,
            conditionType: currMapped.type,
            iconUri: null,
            humidityPercent:
              typeof omJson.current?.relative_humidity_2m === 'number'
                ? Math.round(omJson.current.relative_humidity_2m)
                : null,
            windKph:
              typeof omJson.current?.wind_speed_10m === 'number'
                ? Math.round(omJson.current.wind_speed_10m)
                : null,
            precipitationProbPercent:
              typeof omJson.current?.precipitation_probability === 'number'
                ? Math.round(omJson.current.precipitation_probability)
                : null,
            uvIndex: null,
            isDaytime: omJson.current?.is_day !== 0,
          },
          daily: times.slice(0, 5).map((dateIso, i) => {
            const mapped = mapWmoWeatherCode(Number(omJson.daily?.weather_code?.[i] ?? 0));
            return {
              dateIso,
              conditionText: mapped.text,
              conditionType: mapped.type,
              iconUri: null,
              maxTempC: Number(omJson.daily?.temperature_2m_max?.[i] ?? 0),
              minTempC: Number(omJson.daily?.temperature_2m_min?.[i] ?? 0),
              rainProbPercent:
                typeof omJson.daily?.precipitation_probability_max?.[i] === 'number'
                  ? Math.round(omJson.daily.precipitation_probability_max[i])
                  : null,
              sunriseIso: omJson.daily?.sunrise?.[i] ?? null,
              sunsetIso: omJson.daily?.sunset?.[i] ?? null,
            };
          }),
        };
      }

      if (weatherCache.size > 120) {
        const firstKey = weatherCache.keys().next().value;
        if (firstKey) weatherCache.delete(firstKey);
      }
      weatherCache.set(cacheKey, {
        expiresAt: Date.now() + 15 * 60 * 1000,
        data: payload,
      });

      return res.json(payload);
    } catch (error) {
      console.error('Weather API error:', error);
      return res.status(502).json({
        error: 'Unable to fetch temple weather forecast right now.',
      });
    }
  });

  if (!isProduction) {
    // Serve public/audio directly from disk so newly added recordings are immediately available without Vite's startup public-dir cache
    app.use('/audio', express.static(path.resolve(__dirname, 'public', 'audio')));

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });

    // HMR/WebSocket is intentionally disabled in this preview environment; serve a
    // clean no-WebSocket /@vite/client shim implementing all 5 Vite client exports
    // so CSS injection works normally without triggering WebSocket connection errors.
    app.get('/@vite/client', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache');
      res.send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  const noop = () => {};
  return {
    data: {},
    accept: noop,
    acceptExports: noop,
    dispose: noop,
    prune: noop,
    decline: noop,
    invalidate: noop,
    on: noop,
    off: noop,
    send: noop,
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (search ? '&' + search.slice(1) : '') + (hash || '');
}
export class ErrorOverlay extends HTMLElement {}
`);
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OnlyDevotional9 server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
