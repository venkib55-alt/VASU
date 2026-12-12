import { registerSW } from 'virtual:pwa-register';
import type { Bhajan } from '../types';

const CONFIG_CACHE_NAME = 'onlydevotional9-config-v1';
const FORCED_OFFLINE_CONFIG_URL = '/offline-data/config/forced-offline.json';
const FORCED_OFFLINE_STORAGE_KEY = 'onlydevotional9_forced_offline_v1';
const VISITED_CACHE_NAME = 'onlydevotional9-visited-bhajans-v1';
const VISITED_STORAGE_KEY = 'onlydevotional9_visited_bhajans_v1';
const COMMUNITY_SNAPSHOT_KEY = 'onlydevotional9_community_snapshot_v1';
const MAX_VISITED_BHAJANS = 100;

export interface OfflineSyncState {
  swRegistered: boolean;
  offlineReady: boolean;
  updateAvailable: boolean;
  visitedCount: number;
  forcedOffline: boolean;
}

export interface OfflineCacheSummary {
  visitedBhajans: number;
  cachedAssets: number;
  cacheBuckets: number;
}

type SyncListener = (state: OfflineSyncState) => void;

function readForcedOfflineStorage(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(FORCED_OFFLINE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

const listeners = new Set<SyncListener>();
let swUpdateFn: ((reloadPage?: boolean) => Promise<void>) | null = null;
let currentState: OfflineSyncState = {
  swRegistered: false,
  offlineReady: false,
  updateAvailable: false,
  visitedCount: readStoredVisitedBhajans().length,
  forcedOffline: readForcedOfflineStorage(),
};

function emitState(partial: Partial<OfflineSyncState>): void {
  currentState = { ...currentState, ...partial };
  for (const listener of listeners) {
    try {
      listener(currentState);
    } catch {
      // isolate subscriber errors
    }
  }
}

export function subscribeOfflineState(listener: SyncListener): () => void {
  listeners.add(listener);
  listener(currentState);
  return () => {
    listeners.delete(listener);
  };
}

export function getOfflineSyncState(): OfflineSyncState {
  return currentState;
}

export function applyServiceWorkerUpdate(): void {
  if (swUpdateFn) {
    void swUpdateFn(true);
  }
}

async function writeForcedOfflineCacheFlag(enabled: boolean): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await caches.open(CONFIG_CACHE_NAME);
    await cache.put(
      new Request(FORCED_OFFLINE_CONFIG_URL),
      new Response(JSON.stringify({ enabled, updatedAtMs: Date.now() }), {
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      })
    );
  } catch {
    // ignore Cache Storage errors
  }
}

export function getForcedOfflineMode(): boolean {
  return currentState.forcedOffline;
}

/** Toggle distraction-free 'Go Offline' mode: forces SW & Firestore to use cached content only */
export async function setForcedOfflineMode(enabled: boolean): Promise<void> {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(FORCED_OFFLINE_STORAGE_KEY, enabled ? 'true' : 'false');
    } catch {
      // ignore storage quota errors
    }
  }

  // If entering offline mode while connected, warm essential shell assets first before cutting network
  if (enabled && typeof navigator !== 'undefined' && navigator.onLine) {
    await warmDevotionalOfflineCache();
  }

  await writeForcedOfflineCacheFlag(enabled);
  postToServiceWorker({ type: 'SET_FORCED_OFFLINE', enabled });

  try {
    const { syncFirestoreOfflineMode } = await import('../firebase');
    await syncFirestoreOfflineMode(enabled);
  } catch {
    // ignore if Firebase not active
  }

  emitState({ forcedOffline: enabled });
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('onlydevotional9:forced-offline-changed', {
        detail: { enabled },
      })
    );
  }
}

/** Pre-cache current route shell, manifest, and essential static assets for instant offline readiness */
export async function warmDevotionalOfflineCache(): Promise<OfflineCacheSummary> {
  if (typeof window === 'undefined') {
    return { visitedBhajans: 0, cachedAssets: 0, cacheBuckets: 0 };
  }

  const urlsToWarm = [
    '/',
    '/index.html',
    '/audio/manifest.json',
    '/icon.svg',
    window.location.href,
  ];

  if ('caches' in window && !currentState.forcedOffline) {
    try {
      const cache = await caches.open('onlydevotional9-dev-pages-v1');
      for (const rawUrl of urlsToWarm) {
        try {
          const parsed = new URL(rawUrl, window.location.origin);
          if (parsed.origin !== window.location.origin) continue;
          const res = await fetch(parsed.href, { credentials: 'same-origin' });
          if (res.ok) {
            await cache.put(new Request(parsed.href), res.clone());
          }
        } catch {
          // ignore individual fetch errors
        }
      }
    } catch {
      // ignore Cache API errors
    }
  }

  postToServiceWorker({ type: 'WARM_OFFLINE_CACHE', urls: urlsToWarm });
  return getOfflineCacheSummary();
}

export async function getOfflineCacheSummary(): Promise<OfflineCacheSummary> {
  const visitedBhajans = readStoredVisitedBhajans().length;
  if (typeof window === 'undefined' || !('caches' in window)) {
    return { visitedBhajans, cachedAssets: 0, cacheBuckets: 0 };
  }
  try {
    const names = await caches.keys();
    let cachedAssets = 0;
    for (const name of names) {
      const cache = await caches.open(name);
      const keys = await cache.keys();
      cachedAssets += keys.length;
    }
    return {
      visitedBhajans,
      cachedAssets,
      cacheBuckets: names.length,
    };
  } catch {
    return { visitedBhajans, cachedAssets: 0, cacheBuckets: 0 };
  }
}

/** Register the Workbox precaching Service Worker once at app boot */
export function initOfflineServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  const initialForced = readForcedOfflineStorage();
  void writeForcedOfflineCacheFlag(initialForced);

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    postToServiceWorker({
      type: 'SET_FORCED_OFFLINE',
      enabled: currentState.forcedOffline,
    });
  });

  try {
    swUpdateFn = registerSW({
      immediate: true,
      onRegisteredSW() {
        emitState({ swRegistered: true });
        postToServiceWorker({
          type: 'SET_FORCED_OFFLINE',
          enabled: currentState.forcedOffline,
        });
      },
      onOfflineReady() {
        emitState({ swRegistered: true, offlineReady: true });
        postToServiceWorker({
          type: 'SET_FORCED_OFFLINE',
          enabled: currentState.forcedOffline,
        });
      },
      onNeedRefresh() {
        emitState({ updateAvailable: true });
      },
      onRegisterError(err: unknown) {
        console.warn('Service Worker registration note:', err);
      },
    });
  } catch (err) {
    console.warn('Service Worker init skipped:', err);
  }
}

function postToServiceWorker(message: Record<string, unknown>): void {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }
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

function readStoredVisitedBhajans(): Bhajan[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(VISITED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is Bhajan =>
        Boolean(item) && typeof item.id === 'string' && typeof item.title === 'string'
    );
  } catch {
    return [];
  }
}

function writeStoredVisitedBhajans(list: Bhajan[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      VISITED_STORAGE_KEY,
      JSON.stringify(list.slice(0, MAX_VISITED_BHAJANS))
    );
  } catch {
    // ignore quota errors
  }
}

/** Persist a visited bhajan into Cache Storage + Service Worker + localStorage for offline reading */
export async function recordVisitedBhajan(
  bhajan: Bhajan,
  visitUrl?: string
): Promise<void> {
  if (!bhajan || !bhajan.id) return;

  // 1. Update localStorage MRU list immediately (synchronous read on offline reload)
  const existing = readStoredVisitedBhajans().filter((b) => b.id !== bhajan.id);
  const updated = [bhajan, ...existing].slice(0, MAX_VISITED_BHAJANS);
  writeStoredVisitedBhajans(updated);
  emitState({ visitedCount: updated.length });

  // 2. Write directly into Cache Storage so it survives even if SW is still activating
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cache = await caches.open(VISITED_CACHE_NAME);
      const recordUrl = `/offline-data/bhajan/${encodeURIComponent(bhajan.id)}.json`;
      await cache.put(
        new Request(recordUrl),
        new Response(
          JSON.stringify({ ...bhajan, cachedAtMs: Date.now() }),
          { headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        )
      );
    } catch {
      // ignore Cache API restrictions
    }
  }

  // 3. Notify Service Worker to cache the visited route & bhajan record
  postToServiceWorker({
    type: 'CACHE_VISITED_BHAJAN',
    bhajan,
    url: visitUrl || (typeof window !== 'undefined' ? window.location.href : undefined),
  });
}

/** Cache the latest public community bhajans snapshot whenever online so they remain available offline */
export function cacheCommunityBhajansSnapshot(bhajans: Bhajan[]): void {
  if (typeof window === 'undefined' || !Array.isArray(bhajans) || bhajans.length === 0) {
    return;
  }
  try {
    localStorage.setItem(
      COMMUNITY_SNAPSHOT_KEY,
      JSON.stringify(bhajans.slice(0, MAX_VISITED_BHAJANS))
    );
  } catch {
    // ignore storage quota
  }

  postToServiceWorker({
    type: 'CACHE_BHAJAN_BATCH',
    bhajans: bhajans.slice(0, 60),
  });
}

/** Synchronously load previously visited + cached community bhajans for instant offline startup */
export function loadCachedOfflineBhajans(): Bhajan[] {
  if (typeof window === 'undefined') return [];
  const byId = new Map<string, Bhajan>();

  for (const b of readStoredVisitedBhajans()) {
    byId.set(b.id, b);
  }

  try {
    const raw = localStorage.getItem(COMMUNITY_SNAPSHOT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (item && typeof item.id === 'string' && !byId.has(item.id)) {
            byId.set(item.id, item as Bhajan);
          }
        }
      }
    }
  } catch {
    // ignore corrupted snapshot
  }

  return Array.from(byId.values());
}

/** Also hydrate any records stored in the Workbox Cache Storage bucket */
export async function hydrateBhajansFromCacheStorage(): Promise<Bhajan[]> {
  if (typeof window === 'undefined' || !('caches' in window)) return [];
  try {
    const cache = await caches.open(VISITED_CACHE_NAME);
    const keys = await cache.keys();
    const results: Bhajan[] = [];
    for (const req of keys) {
      const url = new URL(req.url);
      if (!url.pathname.startsWith('/offline-data/bhajan/')) continue;
      const res = await cache.match(req);
      if (!res) continue;
      try {
        const data = (await res.json()) as Bhajan;
        if (data && typeof data.id === 'string' && typeof data.title === 'string') {
          results.push(data);
        }
      } catch {
        // skip malformed entry
      }
    }
    return results;
  } catch {
    return [];
  }
}

export function getVisitedBhajanIds(): Set<string> {
  return new Set(readStoredVisitedBhajans().map((b) => b.id));
}

const PRESERVED_OFFLINE_CACHES = new Set<string>([
  CONFIG_CACHE_NAME,
  VISITED_CACHE_NAME,
  'onlydevotional9-temple-tours-v1',
]);

/**
 * Clears stale shell/page/runtime caches while preserving user-downloaded
 * offline Temple Virtual Tours, saved bhajan reads, and Go Offline config,
 * triggers a Service Worker update check, and reloads the webpage cleanly.
 */
export async function refreshWebpageCachesAndReload(): Promise<void> {
  if (typeof window === 'undefined') return;

  if ('caches' in window) {
    try {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => !PRESERVED_OFFLINE_CACHES.has(name))
          .map((name) => caches.delete(name))
      );
    } catch {
      // ignore Cache API cleanup errors
    }
  }

  if ('serviceWorker' in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(
        registrations.map(async (reg) => {
          try {
            await reg.update();
            if (reg.waiting) {
              reg.waiting.postMessage({ type: 'SKIP_WAITING' });
            }
          } catch {
            // ignore individual SW update failures
          }
        })
      );
    } catch {
      // ignore SW lookup errors
    }
  }

  window.location.reload();
}
