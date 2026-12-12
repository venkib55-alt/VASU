import { useEffect, useRef, useState } from 'react';
import type { LanguageCode } from '../i18n/translations';

export interface TranslatableEntry {
  id: string;
  fields: Record<string, string>;
}

type TranslationMap = Record<string, Record<string, string>>;

function getStorageKey(namespace: string, language: LanguageCode): string {
  return `onlydevotional9_dyn_tr_v2::${namespace}::${language}`;
}

function loadCachedMap(namespace: string, language: LanguageCode): TranslationMap {
  if (typeof window === 'undefined' || language === 'en') return {};
  try {
    const raw = localStorage.getItem(getStorageKey(namespace, language));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as TranslationMap) : {};
  } catch {
    return {};
  }
}

function saveCachedMap(
  namespace: string,
  language: LanguageCode,
  map: TranslationMap
): void {
  if (typeof window === 'undefined' || language === 'en') return;
  try {
    localStorage.setItem(getStorageKey(namespace, language), JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

let translationQuotaPauseUntil = 0;

/**
 * Translates structured tab entries (Vedic Medicine remedies, Yoga Mudras, Asanas, etc.)
 * into the active language using `/api/translate-batch` with localStorage caching and
 * smooth chunked batching so the visible items appear translated quickly.
 */
export function useDynamicTranslations(
  namespace: string,
  language: LanguageCode,
  entries: TranslatableEntry[],
  priorityIds: string[] = []
): {
  translatedMap: TranslationMap;
  isTranslating: boolean;
} {
  const [translatedMap, setTranslatedMap] = useState<TranslationMap>(() =>
    loadCachedMap(namespace, language)
  );
  const [isTranslating, setIsTranslating] = useState(false);

  const entriesRef = useRef(entries);
  entriesRef.current = entries;

  const priorityKey = priorityIds.join(',');

  useEffect(() => {
    if (language === 'en') {
      setTranslatedMap({});
      setIsTranslating(false);
      return;
    }

    let cancelled = false;
    const cached = loadCachedMap(namespace, language);
    setTranslatedMap(cached);

    if (Date.now() < translationQuotaPauseUntil) {
      setIsTranslating(false);
      return;
    }

    const prioritySet = new Set(priorityIds);
    const allEntries = entriesRef.current;

    // Sort priority (expanded / visible) entries first so user sees immediate translations
    const missing = allEntries
      .filter((entry) => !cached[entry.id])
      .sort((a, b) => {
        const aP = prioritySet.has(a.id) ? 0 : 1;
        const bP = prioritySet.has(b.id) ? 0 : 1;
        return aP - bP;
      });

    if (missing.length === 0) {
      setIsTranslating(false);
      return;
    }

    const runBatches = async () => {
      setIsTranslating(true);
      let workingMap: TranslationMap = { ...cached };
      const chunks: TranslatableEntry[][] = [];
      const batchSize = 8;
      for (let i = 0; i < missing.length; i += batchSize) {
        chunks.push(missing.slice(i, i + batchSize));
      }

      let rateLimited = false;
      const runOne = async (chunk: TranslatableEntry[]) => {
        if (cancelled || rateLimited) return;
        try {
          const res = await fetch('/api/translate-batch', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              targetLanguage: language,
              namespace,
              entries: chunk,
            }),
          });
          if (res.status === 429 || res.status === 503) {
            translationQuotaPauseUntil = Date.now() + 60_000;
            rateLimited = true;
            return;
          }
          if (!res.ok) return;
          const data = (await res.json()) as { translations?: TranslationMap };
          if (cancelled) return;
          if (data.translations && Object.keys(data.translations).length > 0) {
            workingMap = { ...workingMap, ...data.translations };
            setTranslatedMap({ ...workingMap });
            saveCachedMap(namespace, language, workingMap);
          }
        } catch {
          // ignore network hiccup on chunk
        }
      };

      // Run up to 3 chunks concurrently (chunk 0 holds visible priority items)
      let nextIdx = 0;
      const workerCount = Math.min(3, chunks.length);
      await Promise.all(
        Array.from({ length: workerCount }, async () => {
          while (nextIdx < chunks.length && !cancelled && !rateLimited) {
            const idx = nextIdx++;
            await runOne(chunks[idx]);
          }
        })
      );

      if (!cancelled) {
        setIsTranslating(false);
      }
    };

    void runBatches();

    return () => {
      cancelled = true;
    };
  }, [namespace, language, priorityKey]);

  return { translatedMap, isTranslating };
}
