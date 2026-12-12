import { useCallback, useEffect, useRef, useState } from 'react';
import { Globe, RefreshCw, X } from 'lucide-react';
import { getLanguageOption, type LanguageCode } from '../i18n/translations';
import {
  containsDevanagari,
  isBrahmicNonDevanagariTarget,
  transliterateDevanagari,
} from '../utils/devanagariTransliterator';
import { lookupUiComponentGlossary } from '../i18n/uiComponentGlossary';
import { getForcedOfflineMode } from '../pwa/offlineLibrary';

interface WebpageLanguageTranslatorProps {
  language: LanguageCode;
  activeSection: string;
}

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'SVG',
  'CODE',
  'PRE',
  'TEXTAREA',
  'IFRAME',
  'CANVAS',
]);

const SKIP_EXACT = new Set([
  '@OnlyDevotional9',
  'OnlyDevotional9',
  'AI',
  'BPM',
  'PWA',
  'Hz',
  'dB',
  'AM',
  'PM',
  'OK',
  'PDF',
  'MP3',
  'WAV',
  'URL',
  'OM',
  'Om',
]);

const STORAGE_PREFIX = 'onlydevotional9_dom_tr_v3::';
const MAX_CACHED_KEYS_PER_LANG = 2500;

// Module-level WeakMaps preserve clean original source text across re-renders & language switches
const originalTextMap = new WeakMap<Text, string>();
const appliedTextMap = new WeakMap<Text, string>();
const memoryCacheByLang = new Map<string, Map<string, string>>();

function getLangCache(lang: LanguageCode): Map<string, string> {
  let cache = memoryCacheByLang.get(lang);
  if (cache) return cache;
  cache = new Map<string, string>();
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${lang}`);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, string>;
        if (parsed && typeof parsed === 'object') {
          for (const [k, v] of Object.entries(parsed)) {
            if (typeof v === 'string' && v.trim().length > 0) {
              cache.set(k, v);
            }
          }
        }
      }
    } catch {
      // ignore malformed localStorage
    }
  }
  memoryCacheByLang.set(lang, cache);
  return cache;
}

function persistLangCache(lang: LanguageCode, cache: Map<string, string>): void {
  if (typeof window === 'undefined') return;
  try {
    const entries = Array.from(cache.entries());
    const trimmed =
      entries.length > MAX_CACHED_KEYS_PER_LANG
        ? entries.slice(entries.length - MAX_CACHED_KEYS_PER_LANG)
        : entries;
    const obj: Record<string, string> = {};
    for (const [k, v] of trimmed) {
      obj[k] = v;
    }
    localStorage.setItem(`${STORAGE_PREFIX}${lang}`, JSON.stringify(obj));
  } catch {
    // ignore storage quota limits
  }
}

export function lookupCachedDomTranslation(
  lang: LanguageCode,
  sourceText: string
): string | undefined {
  if (lang === 'en') return sourceText;
  const trimmed = sourceText.trim();
  if (!trimmed) return undefined;
  return getLangCache(lang).get(trimmed);
}

export function storeCachedDomTranslation(
  lang: LanguageCode,
  sourceText: string,
  translatedText: string
): void {
  if (lang === 'en') return;
  const src = sourceText.trim();
  const tr = translatedText.trim();
  if (!src || !tr) return;
  const cache = getLangCache(lang);
  cache.set(src, tr);
  persistLangCache(lang, cache);
}

function isProtectedElement(el: Element | null): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName)) return true;
    if (cur.getAttribute('data-no-translate') === 'true') return true;
    if (cur.getAttribute('translate') === 'no') return true;
    cur = cur.parentElement;
  }
  return false;
}

function hasEnglishWord(core: string): boolean {
  if (core.length < 2) return false;
  if (SKIP_EXACT.has(core)) return false;
  if (!/[A-Za-z]{2,}/.test(core)) return false;
  if (/^(https?:\/\/|www\.|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,})/i.test(core)) return false;
  if (/^[\d\s.,:/%+-]+(BPM|Hz|dB|AM|PM|ms|px|km|min|sec|MB|KB)?$/i.test(core)) return false;
  return true;
}

function splitWhitespace(text: string): { lead: string; core: string; trail: string } {
  const match = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!match) return { lead: '', core: text, trail: '' };
  return { lead: match[1] || '', core: match[2] || '', trail: match[3] || '' };
}

function restoreAllToOriginal(root: HTMLElement): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode() as Text | null;
  while (node) {
    const orig = originalTextMap.get(node);
    const applied = appliedTextMap.get(node);
    if (orig !== undefined && applied !== undefined && node.nodeValue === applied) {
      node.nodeValue = orig;
      appliedTextMap.delete(node);
    }
    node = walker.nextNode() as Text | null;
  }

  const inputs = root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    'input[data-orig-placeholder], textarea[data-orig-placeholder]'
  );
  inputs.forEach((input) => {
    const origPlaceholder = input.getAttribute('data-orig-placeholder');
    if (origPlaceholder !== null) {
      input.placeholder = origPlaceholder;
    }
  });
}

export function WebpageLanguageTranslator({
  language,
  activeSection,
}: WebpageLanguageTranslatorProps) {
  const [pendingBatches, setPendingBatches] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [dismissedError, setDismissedError] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const debounceTimerRef = useRef<number | null>(null);
  const inFlightStringsRef = useRef<Set<string>>(new Set());
  const retryTickRef = useRef(0);
  const [retryCounter, setRetryCounter] = useState(0);

  const scanAndTranslate = useCallback(
    async (targetLang: LanguageCode, signal: AbortSignal) => {
      const root = document.getElementById('root') || document.body;
      if (!root) return;

      if (targetLang === 'en') {
        restoreAllToOriginal(root);
        setPendingBatches(0);
        setErrorMessage(null);
        return;
      }

      const cache = getLangCache(targetLang);
      const isBrahmicTarget = isBrahmicNonDevanagariTarget(targetLang);

      interface PendingTextRef {
        node: Text;
        lead: string;
        core: string;
        trail: string;
        inViewport: boolean;
      }

      interface PendingPlaceholderRef {
        el: HTMLInputElement | HTMLTextAreaElement;
        core: string;
      }

      const pendingNodesByCore = new Map<string, PendingTextRef[]>();
      const pendingPlaceholdersByCore = new Map<string, PendingPlaceholderRef[]>();
      const priorityCores: string[] = [];
      const secondaryCores: string[] = [];
      const queuedSet = new Set<string>();

      const viewportHeight = window.innerHeight || 900;

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode() as Text | null;
      while (node) {
        const parent = node.parentElement;
        if (parent && !isProtectedElement(parent)) {
          const currentVal = node.nodeValue || '';
          const lastApplied = appliedTextMap.get(node);
          let sourceVal: string;

          if (lastApplied !== undefined && currentVal === lastApplied) {
            sourceVal = originalTextMap.get(node) ?? currentVal;
          } else {
            sourceVal = currentVal;
            originalTextMap.set(node, sourceVal);
            appliedTextMap.delete(node);
          }

          const { lead, core, trail } = splitWhitespace(sourceVal);
          const hasEng = hasEnglishWord(core);
          const hasDeva = containsDevanagari(core);

          // Case 1: Pure Devanagari text (Sanskrit shlokas, mantras, headings) — instant deterministic script conversion!
          if (hasDeva && !hasEng) {
            if (isBrahmicTarget) {
              const converted = transliterateDevanagari(core, targetLang);
              const nextFull = `${lead}${converted}${trail}`;
              if (node.nodeValue !== nextFull) {
                node.nodeValue = nextFull;
              }
              appliedTextMap.set(node, nextFull);
              node = walker.nextNode() as Text | null;
              continue;
            }
            if (targetLang === 'ur') {
              const cachedUrdu = cache.get(core);
              if (cachedUrdu) {
                const nextFull = `${lead}${cachedUrdu}${trail}`;
                if (node.nodeValue !== nextFull) node.nodeValue = nextFull;
                appliedTextMap.set(node, nextFull);
                node = walker.nextNode() as Text | null;
                continue;
              }
              // Fall through to queue for Urdu rendering via API
            } else {
              // Hindi, Marathi, Sanskrit already use Devanagari — restore original cleanly if needed
              if (node.nodeValue !== sourceVal) {
                node.nodeValue = sourceVal;
              }
              appliedTextMap.delete(node);
              node = walker.nextNode() as Text | null;
              continue;
            }
          }

          // Case 2: English text (or mixed English + Devanagari, or Devanagari -> Urdu)
          if (hasEng || (hasDeva && targetLang === 'ur')) {
            const cachedTranslation =
              lookupUiComponentGlossary(targetLang, core) ?? cache.get(core);
            if (cachedTranslation) {
              const sanitized = isBrahmicTarget
                ? transliterateDevanagari(cachedTranslation, targetLang)
                : cachedTranslation;
              const nextFull = `${lead}${sanitized}${trail}`;
              if (node.nodeValue !== nextFull) {
                node.nodeValue = nextFull;
              }
              appliedTextMap.set(node, nextFull);
            } else {
              // If mixed Devanagari + English and target is Brahmic, immediately transliterate Devanagari part
              // while waiting for the API translation of the full string so no Hindi script flashes
              if (hasDeva && isBrahmicTarget) {
                const interim = `${lead}${transliterateDevanagari(core, targetLang)}${trail}`;
                if (node.nodeValue !== interim) {
                  node.nodeValue = interim;
                }
                appliedTextMap.set(node, interim);
              }

              const rect = parent.getBoundingClientRect();
              const inViewport =
                rect.width > 0 &&
                rect.height > 0 &&
                rect.top < viewportHeight * 1.45 &&
                rect.bottom > -250;

              let bucket = pendingNodesByCore.get(core);
              if (!bucket) {
                bucket = [];
                pendingNodesByCore.set(core, bucket);
              }
              bucket.push({ node, lead, core, trail, inViewport });

              if (!queuedSet.has(core) && !inFlightStringsRef.current.has(`${targetLang}::${core}`)) {
                queuedSet.add(core);
                if (inViewport) {
                  priorityCores.push(core);
                } else {
                  secondaryCores.push(core);
                }
              }
            }
          }
        }
        node = walker.nextNode() as Text | null;
      }

      // Also translate input placeholders cleanly
      const inputs = root.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        'input[placeholder], textarea[placeholder]'
      );
      inputs.forEach((el) => {
        if (isProtectedElement(el)) return;
        let origPh = el.getAttribute('data-orig-placeholder');
        if (!origPh) {
          origPh = el.placeholder;
          el.setAttribute('data-orig-placeholder', origPh);
        }
        const core = origPh.trim();
        if (!hasEnglishWord(core)) return;
        const cached =
          lookupUiComponentGlossary(targetLang, core) ?? cache.get(core);
        if (cached) {
          const clean = isBrahmicTarget ? transliterateDevanagari(cached, targetLang) : cached;
          if (el.placeholder !== clean) el.placeholder = clean;
        } else {
          let bucket = pendingPlaceholdersByCore.get(core);
          if (!bucket) {
            bucket = [];
            pendingPlaceholdersByCore.set(core, bucket);
          }
          bucket.push({ el, core });
          if (!queuedSet.has(core) && !inFlightStringsRef.current.has(`${targetLang}::${core}`)) {
            queuedSet.add(core);
            priorityCores.push(core);
          }
        }
      });

      const orderedMissing = [...priorityCores, ...secondaryCores];
      if (orderedMissing.length === 0) return;

      // In Go Offline mode or when network is unavailable, keep instant glossary + cached UI translations cleanly without network errors
      if (getForcedOfflineMode() || (typeof navigator !== 'undefined' && !navigator.onLine)) {
        return;
      }

      // Viewport-first balanced batching: compact batches finish fast (~1.5-4s) without saturating API quota or timing out
      const batches: string[][] = [];
      let currentBatch: string[] = [];
      let currentChars = 0;

      for (const str of orderedMissing) {
        const len = str.length;
        const isFirstBatch = batches.length === 0;
        const maxItems = isFirstBatch ? 12 : 16;
        const maxChars = isFirstBatch ? 1100 : 1500;
        if (
          currentBatch.length >= maxItems ||
          (currentBatch.length > 0 && currentChars + len > maxChars)
        ) {
          batches.push(currentBatch);
          currentBatch = [];
          currentChars = 0;
        }
        currentBatch.push(str);
        currentChars += len;
        inFlightStringsRef.current.add(`${targetLang}::${str}`);
      }
      if (currentBatch.length > 0) {
        batches.push(currentBatch);
      }

      setPendingBatches((prev) => prev + batches.length);
      setErrorMessage(null);

      const applyTranslationsToDom = (translations: Record<string, string>) => {
        let updatedCache = false;
        for (const [sourceCore, translatedCore] of Object.entries(translations)) {
          if (typeof translatedCore !== 'string' || !translatedCore.trim()) continue;
          const rawClean = translatedCore.trim();
          // Ensure zero stray Devanagari leaks into Telugu/Tamil/Kannada/Malayalam/Gujarati/Bengali/Punjabi/Odia/Assamese
          const clean = isBrahmicTarget
            ? transliterateDevanagari(rawClean, targetLang)
            : rawClean;
          cache.set(sourceCore, clean);
          updatedCache = true;

          const refs = pendingNodesByCore.get(sourceCore);
          if (refs) {
            for (const ref of refs) {
              const origNow = originalTextMap.get(ref.node);
              if (origNow && splitWhitespace(origNow).core === sourceCore) {
                const nextFull = `${ref.lead}${clean}${ref.trail}`;
                ref.node.nodeValue = nextFull;
                appliedTextMap.set(ref.node, nextFull);
              }
            }
          }

          const phRefs = pendingPlaceholdersByCore.get(sourceCore);
          if (phRefs) {
            for (const phRef of phRefs) {
              if (phRef.el.getAttribute('data-orig-placeholder')?.trim() === sourceCore) {
                phRef.el.placeholder = clean;
              }
            }
          }
        }
        if (updatedCache) {
          persistLangCache(targetLang, cache);
        }
      };

      const fetchBatchWithRetry = async (
        batchStrings: string[],
        allowSplitRetry: boolean
      ): Promise<{ ok: boolean; status: number; error?: string }> => {
        const response = await fetch('/api/translate-strings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal,
          body: JSON.stringify({
            targetLanguage: targetLang,
            strings: batchStrings,
          }),
        });

        if (signal.aborted) {
          return { ok: true, status: 200 };
        }

        if (response.ok) {
          const data = (await response.json()) as {
            translations?: Record<string, string>;
          };
          if (!signal.aborted && data.translations) {
            applyTranslationsToDom(data.translations);
          }
          return { ok: true, status: response.status };
        }

        const errData = (await response.json().catch(() => ({}))) as { error?: string };

        // On transient 503/timeout, pause briefly and retry once with smaller halves before surfacing an error
        if (response.status === 503 && allowSplitRetry && !signal.aborted) {
          await new Promise((resolve) => window.setTimeout(resolve, 1100));
          if (signal.aborted) return { ok: true, status: 200 };
          if (batchStrings.length > 6) {
            const mid = Math.ceil(batchStrings.length / 2);
            const firstHalf = await fetchBatchWithRetry(batchStrings.slice(0, mid), false);
            if (!firstHalf.ok) return firstHalf;
            return fetchBatchWithRetry(batchStrings.slice(mid), false);
          }
          return fetchBatchWithRetry(batchStrings, false);
        }

        return {
          ok: false,
          status: response.status,
          error: errData.error,
        };
      };

      let nextIdx = 0;
      let hitRateLimit = false;
      let completedBatches = 0;

      const worker = async () => {
        while (nextIdx < batches.length && !signal.aborted && !hitRateLimit) {
          const myBatchIdx = nextIdx++;
          const myBatch = batches[myBatchIdx];
          if (myBatchIdx >= 2) {
            await new Promise((resolve) => window.setTimeout(resolve, 180));
            if (signal.aborted || hitRateLimit) {
              for (const s of myBatch) {
                inFlightStringsRef.current.delete(`${targetLang}::${s}`);
              }
              completedBatches += 1;
              if (!signal.aborted) {
                setPendingBatches((prev) => Math.max(0, prev - 1));
              }
              break;
            }
          }
          try {
            const result = await fetchBatchWithRetry(myBatch, true);
            if (signal.aborted) return;

            if (!result.ok) {
              if (result.status === 429 || result.status === 503) {
                hitRateLimit = true;
              }
              setErrorMessage(
                result.error ||
                  'Some webpage text could not be translated right now. Please tap Retry.'
              );
              setDismissedError(false);
            }
          } catch (err) {
            if (!signal.aborted) {
              const msg =
                err instanceof Error && err.name === 'AbortError'
                  ? null
                  : 'Unable to reach translation service right now. Please tap Retry.';
              if (msg) {
                setErrorMessage(msg);
                setDismissedError(false);
              }
            }
          } finally {
            for (const s of myBatch) {
              inFlightStringsRef.current.delete(`${targetLang}::${s}`);
            }
            completedBatches += 1;
            if (!signal.aborted) {
              setPendingBatches((prev) => Math.max(0, prev - 1));
            }
          }
        }
      };

      const concurrency = Math.min(2, batches.length);
      await Promise.all(Array.from({ length: concurrency }, () => worker()));

      // Ensure any batches skipped due to early rate-limit/busy stop do not leave pendingBatches or inFlightStrings stuck
      if (nextIdx < batches.length) {
        const remainingCount = batches.length - completedBatches;
        for (let idx = nextIdx; idx < batches.length; idx++) {
          for (const s of batches[idx]) {
            inFlightStringsRef.current.delete(`${targetLang}::${s}`);
          }
        }
        if (!signal.aborted && remainingCount > 0) {
          setPendingBatches((prev) => Math.max(0, prev - remainingCount));
        }
      }
    },
    []
  );

  useEffect(() => {
    const langOption = getLanguageOption(language);
    document.documentElement.lang = language;
    document.documentElement.dir = langOption.rtl ? 'rtl' : 'ltr';

    if (abortRef.current) {
      abortRef.current.abort();
    }
    inFlightStringsRef.current.clear();
    setPendingBatches(0);
    setErrorMessage(null);
    setDismissedError(false);

    const controller = new AbortController();
    abortRef.current = controller;

    const root = document.getElementById('root') || document.body;

    if (language === 'en') {
      if (root) restoreAllToOriginal(root);
      return () => {
        controller.abort();
      };
    }

    const scheduleScan = (delayMs = 200) => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = window.setTimeout(() => {
        debounceTimerRef.current = null;
        if (!controller.signal.aborted) {
          void scanAndTranslate(language, controller.signal);
        }
      }, delayMs);
    };

    // Immediate initial pass once current render settles
    scheduleScan(15);

    const observer = new MutationObserver((mutations) => {
      let hasRelevantMutation = false;
      for (const m of mutations) {
        if (m.type === 'childList' && m.addedNodes.length > 0) {
          for (const added of Array.from(m.addedNodes)) {
            if (added instanceof Element && !isProtectedElement(added)) {
              hasRelevantMutation = true;
              break;
            }
            if (
              added.nodeType === Node.TEXT_NODE &&
              added.parentElement &&
              !isProtectedElement(added.parentElement)
            ) {
              hasRelevantMutation = true;
              break;
            }
          }
        } else if (m.type === 'characterData' && m.target.nodeType === Node.TEXT_NODE) {
          const textNode = m.target as Text;
          const applied = appliedTextMap.get(textNode);
          if (textNode.nodeValue !== applied && !isProtectedElement(textNode.parentElement)) {
            hasRelevantMutation = true;
          }
        }
        if (hasRelevantMutation) break;
      }
      if (hasRelevantMutation) {
        scheduleScan(90);
      }
    });

    if (root) {
      observer.observe(root, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }

    return () => {
      observer.disconnect();
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
      controller.abort();
    };
  }, [language, activeSection, retryCounter, scanAndTranslate]);

  if (language === 'en') return null;

  const langOption = getLanguageOption(language);
  const showTranslating = pendingBatches > 0;
  const showError = Boolean(errorMessage) && !dismissedError && !showTranslating;

  if (!showTranslating && !showError) return null;

  return (
    <div
      data-no-translate="true"
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-40 max-w-sm rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white/95 dark:bg-[#1B1815]/95 backdrop-blur-sm shadow-lg px-3.5 py-2.5 flex items-center gap-3 text-xs text-[#1C1917] dark:text-[#F4EFE6]"
    >
      <Globe className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
      <div className="min-w-0 flex-1">
        {showTranslating ? (
          <p className="font-medium truncate">
            Translating page into {langOption.nativeName}...
          </p>
        ) : (
          <p className="text-[#57534E] dark:text-[#BDB5AA] leading-snug">
            {errorMessage}
          </p>
        )}
      </div>

      {showError && (
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              retryTickRef.current += 1;
              setRetryCounter(retryTickRef.current);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#B53708] text-white text-[11px] font-medium hover:bg-[#962D06] cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Retry</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissedError(true)}
            aria-label="Dismiss translation notice"
            className="p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
