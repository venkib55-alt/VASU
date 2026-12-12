import type { TemplePhotoItem } from '../components/TemplePhotoGallery';

export const TEMPLE_TOURS_CACHE_NAME = 'onlydevotional9-temple-tours-v1';
const OFFLINE_TOURS_STORAGE_KEY = 'onlydevotional9_offline_temple_tours_v1';
const OFFLINE_TOURS_EVENT = 'onlydevotional9:offline-temple-tours-changed';
const IDB_DB_NAME = 'onlydevotional9_offline_tours_db';
const IDB_STORE_NAME = 'tour_images';
const IDB_VERSION = 1;

export interface OfflineTempleTourRecord {
  templeId: string;
  templeName: string;
  sanskritName: string;
  state?: string;
  presidingDeity?: string;
  sacredSignificance?: string;
  formattedAddress?: string;
  rating?: number | null;
  userRatingCount?: number | null;
  googleMapsURI?: string | null;
  photos: TemplePhotoItem[];
  cachedImageCount: number;
  savedAtMs: number;
}

export interface SaveTourProgress {
  completed: number;
  total: number;
}

// ============================================================================
// IndexedDB Helper for Direct Blob Persistence (works even without SW control)
// ============================================================================

function openToursIdb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_DB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE_NAME)) {
          db.createObjectStore(IDB_STORE_NAME, { keyPath: 'url' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function putBlobInIdb(url: string, blob: Blob, templeId: string): Promise<void> {
  const db = await openToursIdb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
      const store = tx.objectStore(IDB_STORE_NAME);
      store.put({ url, blob, templeId, savedAtMs: Date.now() });
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

async function getBlobFromIdb(url: string): Promise<Blob | null> {
  const db = await openToursIdb();
  if (!db) return null;
  return new Promise<Blob | null>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readonly');
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.get(url);
      req.onsuccess = () => {
        const record = req.result as { blob?: Blob } | undefined;
        db.close();
        resolve(record?.blob ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    } catch {
      db.close();
      resolve(null);
    }
  });
}

async function deleteUrlsFromIdb(urls: string[]): Promise<void> {
  if (urls.length === 0) return;
  const db = await openToursIdb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
      const store = tx.objectStore(IDB_STORE_NAME);
      for (const u of urls) {
        store.delete(u);
      }
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

// ============================================================================
// Metadata Persistence (localStorage + Cache Storage + Service Worker)
// ============================================================================

function readAllStoredToursMap(): Record<string, OfflineTempleTourRecord> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(OFFLINE_TOURS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as Record<string, OfflineTempleTourRecord>;
  } catch {
    return {};
  }
}

function writeAllStoredToursMap(map: Record<string, OfflineTempleTourRecord>): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(OFFLINE_TOURS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota restrictions
  }
  window.dispatchEvent(new CustomEvent(OFFLINE_TOURS_EVENT));
}

function postTourMessageToSW(message: Record<string, unknown>): void {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  const active = navigator.serviceWorker.controller;
  if (active) {
    active.postMessage(message);
    return;
  }
  void navigator.serviceWorker.ready
    .then((reg) => {
      reg.active?.postMessage(message);
    })
    .catch(() => {
      // ignore if SW not yet active
    });
}

export function loadAllOfflineTempleTours(): Record<string, OfflineTempleTourRecord> {
  return readAllStoredToursMap();
}

export function getOfflineTempleTour(templeId: string): OfflineTempleTourRecord | null {
  const all = readAllStoredToursMap();
  return all[templeId] ?? null;
}

export function subscribeOfflineTempleTours(
  listener: (tours: Record<string, OfflineTempleTourRecord>) => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => listener(readAllStoredToursMap());
  window.addEventListener(OFFLINE_TOURS_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(OFFLINE_TOURS_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

// ============================================================================
// Image Asset Caching (CORS Blob + IndexedDB + Cache Storage + Opaque fallback)
// ============================================================================

async function cacheSingleTourImage(
  url: string,
  templeId: string,
  cache: Cache | null
): Promise<boolean> {
  if (!url) return false;

  // 1. Try CORS fetch first so we can persist both Cache Storage response & IndexedDB Blob
  try {
    const corsRes = await fetch(url, {
      mode: 'cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    if (corsRes.ok) {
      if (cache) {
        try {
          await cache.put(new Request(url, { mode: 'no-cors', credentials: 'omit' }), corsRes.clone());
        } catch {
          try {
            await cache.put(url, corsRes.clone());
          } catch {
            // ignore Cache API key mismatch
          }
        }
      }
      try {
        const blob = await corsRes.blob();
        if (blob && blob.size > 0) {
          await putBlobInIdb(url, blob, templeId);
        }
      } catch {
        // ignore blob conversion issues
      }
      return true;
    }
  } catch {
    // Fall through to no-cors opaque caching (standard for Google Places photo URLs)
  }

  // 2. Fallback: fetch opaque no-cors response and persist in Cache Storage for SW offline playback
  try {
    const opaqueRes = await fetch(url, {
      mode: 'no-cors',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    if (cache && (opaqueRes.type === 'opaque' || opaqueRes.ok)) {
      await cache.put(url, opaqueRes.clone());
      return true;
    }
  } catch {
    // Network unavailable or blocked
  }

  // 3. Last check: maybe the image is already cached in any Cache Storage bucket
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const existing = await caches.match(url);
      if (existing) {
        if (cache) {
          await cache.put(url, existing.clone());
        }
        return true;
      }
    } catch {
      // ignore
    }
  }

  return false;
}

/**
 * Download and persist the current temple's Virtual Tour data and all gallery images
 * (both full-resolution and thumbnail URIs) for offline viewing in 'Go Offline' mode.
 */
export async function saveTempleTourForOffline(
  input: Omit<OfflineTempleTourRecord, 'cachedImageCount' | 'savedAtMs'>,
  onProgress?: (progress: SaveTourProgress) => void
): Promise<OfflineTempleTourRecord> {
  const uniqueUrls = Array.from(
    new Set(
      input.photos
        .flatMap((p) => [p.fullUri, p.thumbUri])
        .filter((u): u is string => Boolean(u))
    )
  );

  const total = uniqueUrls.length;
  let completed = 0;
  let cachedCount = 0;
  onProgress?.({ completed: 0, total });

  let cache: Cache | null = null;
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      cache = await caches.open(TEMPLE_TOURS_CACHE_NAME);
    } catch {
      cache = null;
    }
  }

  for (const url of uniqueUrls) {
    const ok = await cacheSingleTourImage(url, input.templeId, cache);
    if (ok) cachedCount += 1;
    completed += 1;
    onProgress?.({ completed, total });
  }

  const record: OfflineTempleTourRecord = {
    ...input,
    cachedImageCount: cachedCount,
    savedAtMs: Date.now(),
  };

  // Persist JSON metadata in Cache Storage virtual endpoint
  if (cache) {
    try {
      const recordUrl = `/offline-data/temple-tour/${encodeURIComponent(input.templeId)}.json`;
      await cache.put(
        new Request(recordUrl),
        new Response(JSON.stringify(record), {
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        })
      );
    } catch {
      // ignore Cache API write errors
    }
  }

  // Persist synchronous metadata in localStorage
  const all = readAllStoredToursMap();
  all[input.templeId] = record;
  writeAllStoredToursMap(all);

  // Notify Service Worker so it ensures the record and URLs are registered
  postTourMessageToSW({
    type: 'CACHE_TEMPLE_TOUR',
    tour: record,
    imageUrls: uniqueUrls,
  });

  return record;
}

/** Remove a previously downloaded Temple Virtual Tour from offline storage & Cache API */
export async function removeOfflineTempleTour(templeId: string): Promise<void> {
  const all = readAllStoredToursMap();
  const existing = all[templeId];
  const urlsToClean = existing
    ? Array.from(
        new Set(
          existing.photos
            .flatMap((p) => [p.fullUri, p.thumbUri])
            .filter((u): u is string => Boolean(u))
        )
      )
    : [];

  delete all[templeId];
  writeAllStoredToursMap(all);

  await deleteUrlsFromIdb(urlsToClean);

  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cache = await caches.open(TEMPLE_TOURS_CACHE_NAME);
      const recordUrl = `/offline-data/temple-tour/${encodeURIComponent(templeId)}.json`;
      await cache.delete(new Request(recordUrl));
      for (const u of urlsToClean) {
        await cache.delete(u);
      }
    } catch {
      // ignore Cache API cleanup errors
    }
  }
}

/**
 * Resolve locally stored IndexedDB Blobs into temporary ObjectURLs for a temple's photos.
 * Returns a map of originalUrl -> objectUrl plus a revoke() cleanup callback.
 */
export async function resolveOfflinePhotoBlobUrls(
  photos: TemplePhotoItem[]
): Promise<{ urlMap: Record<string, string>; revoke: () => void }> {
  const uniqueUrls = Array.from(
    new Set(
      photos
        .flatMap((p) => [p.fullUri, p.thumbUri])
        .filter((u): u is string => Boolean(u))
    )
  );

  const urlMap: Record<string, string> = {};
  const createdUrls: string[] = [];

  for (const url of uniqueUrls) {
    const blob = await getBlobFromIdb(url);
    if (blob) {
      const objUrl = URL.createObjectURL(blob);
      urlMap[url] = objUrl;
      createdUrls.push(objUrl);
    }
  }

  return {
    urlMap,
    revoke: () => {
      for (const u of createdUrls) {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // ignore
        }
      }
    },
  };
}
