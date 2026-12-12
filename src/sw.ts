import { clientsClaim } from 'workbox-core';
import {
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
  precacheAndRoute,
  type PrecacheEntry,
} from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import {
  CacheFirst,
  NetworkFirst,
  StaleWhileRevalidate,
} from 'workbox-strategies';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { ExpirationPlugin } from 'workbox-expiration';

interface SwGlobalScope {
  __WB_MANIFEST: Array<PrecacheEntry | string>;
  skipWaiting: () => Promise<void>;
  addEventListener: (
    type: string,
    listener: (event: unknown) => void
  ) => void;
}

interface SwMessageEvent {
  data?: {
    type?: string;
    enabled?: boolean;
    bhajan?: { id?: string; [key: string]: unknown };
    bhajans?: Array<{ id?: string; [key: string]: unknown }>;
    tour?: { templeId?: string; [key: string]: unknown };
    imageUrls?: string[];
    url?: string;
    urls?: string[];
  };
  ports?: ReadonlyArray<MessagePort>;
  waitUntil?: (promise: Promise<unknown>) => void;
}

interface SwFetchEvent {
  request: Request;
  respondWith: (response: Promise<Response> | Response) => void;
}

const swSelf = self as unknown as SwGlobalScope;

const CONFIG_CACHE = 'onlydevotional9-config-v1';
const FORCED_OFFLINE_CONFIG_URL = '/offline-data/config/forced-offline.json';
const VISITED_BHAJANS_CACHE = 'onlydevotional9-visited-bhajans-v1';
const TEMPLE_TOURS_CACHE = 'onlydevotional9-temple-tours-v1';
const AUDIO_CACHE = 'onlydevotional9-classical-audio-v4';
const IMAGES_CACHE = 'onlydevotional9-images-v1';
const GOOGLE_FONTS_STYLE_CACHE = 'onlydevotional9-google-fonts-styles-v1';
const GOOGLE_FONTS_WEB_CACHE = 'onlydevotional9-google-fonts-webfonts-v1';
const API_OFFLINE_CACHE = 'onlydevotional9-api-cache-v1';

// Forced "Go Offline" distraction-free devotional sanctuary state
let forcedOfflineMode: boolean | null = null;

async function readForcedOfflineConfig(): Promise<boolean> {
  if (forcedOfflineMode !== null) {
    return forcedOfflineMode;
  }
  try {
    const cache = await caches.open(CONFIG_CACHE);
    const res = await cache.match(FORCED_OFFLINE_CONFIG_URL);
    if (res) {
      const data = (await res.json()) as { enabled?: boolean };
      forcedOfflineMode = Boolean(data?.enabled);
      return forcedOfflineMode;
    }
  } catch {
    // ignore unreadable config
  }
  forcedOfflineMode = false;
  return false;
}

async function writeForcedOfflineConfig(enabled: boolean): Promise<void> {
  forcedOfflineMode = enabled;
  try {
    const cache = await caches.open(CONFIG_CACHE);
    await cache.put(
      new Request(FORCED_OFFLINE_CONFIG_URL),
      new Response(JSON.stringify({ enabled, updatedAtMs: Date.now() }), {
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      })
    );
  } catch {
    // ignore storage restrictions
  }
}

async function respondStrictlyFromCache(request: Request): Promise<Response> {
  // 1. Exact cache match across all Workbox & app caches
  const exact = await caches.match(request);
  if (exact) return exact;

  // 2. For navigations, serve the cached SPA shell (index.html or root '/')
  if (request.mode === 'navigate') {
    const shell =
      (await caches.match('/index.html')) ||
      (await caches.match('/')) ||
      (await caches.match('/index.html', { ignoreSearch: true }));
    if (shell) return shell;
    return new Response(
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>OnlyDevotional9 — Offline Sanctuary</title></head><body style="font-family:Georgia,serif;background:#F9F6F0;color:#1C1917;padding:2rem;text-align:center;"><h1>Offline Sanctuary Mode</h1><p>This page is not cached yet. Disable Go Offline mode briefly to cache it, then return to Offline Sanctuary.</p></body></html>',
      {
        status: 503,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Forced-Offline': '1',
        },
      }
    );
  }

  // 3. Try query-agnostic match for versioned static/media assets
  const relaxed = await caches.match(request, { ignoreSearch: true });
  if (relaxed) return relaxed;

  // 4. Never touch the network while Go Offline is enabled
  const reqUrl = new URL(request.url);
  if (reqUrl.pathname.startsWith('/api/') || request.headers.get('accept')?.includes('application/json')) {
    return new Response(
      JSON.stringify({
        error: 'Offline Sanctuary mode is active. Serving cached content only.',
        forcedOffline: true,
      }),
      {
        status: 503,
        statusText: 'Offline Sanctuary Active',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'X-Forced-Offline': '1',
        },
      }
    );
  }

  return new Response('', {
    status: 503,
    statusText: 'Offline Sanctuary Active',
    headers: { 'X-Forced-Offline': '1' },
  });
}

// High-priority fetch interceptor: when Go Offline mode is active, force strictly cached responses
swSelf.addEventListener('fetch', (rawEvent: unknown) => {
  const event = rawEvent as SwFetchEvent;
  if (!event?.request) return;

  // Fast path: if already known to be online, let Workbox handle routes normally with zero overhead
  if (forcedOfflineMode === false) return;

  // If forcedOfflineMode is known true, intercept immediately before Workbox
  if (forcedOfflineMode === true) {
    event.respondWith(respondStrictlyFromCache(event.request));
    return;
  }

  // First fetch after SW wake-up: check persisted config before deciding
  event.respondWith(
    (async () => {
      const isForced = await readForcedOfflineConfig();
      if (isForced) {
        return respondStrictlyFromCache(event.request);
      }
      const cached = await caches.match(event.request);
      try {
        return await fetch(event.request);
      } catch {
        if (cached) return cached;
        return respondStrictlyFromCache(event.request);
      }
    })()
  );
});

// Take control immediately on update so devotees always get the newest offline shell
swSelf.skipWaiting();
clientsClaim();

// Purge stale older audio caches whenever the audio archive upgrades
swSelf.addEventListener('activate', (rawEvent: unknown) => {
  const event = rawEvent as { waitUntil?: (p: Promise<unknown>) => void };
  event.waitUntil?.(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith('onlydevotional9-classical-audio-') &&
              key !== AUDIO_CACHE
          )
          .map((key) => caches.delete(key))
      )
    )
  );
});

// 1. Precache the core app shell, bundled curated devotional library, translations & icons
const wbManifest = (self as unknown as SwGlobalScope).__WB_MANIFEST;
precacheAndRoute(wbManifest || []);
cleanupOutdatedCaches();

// 2. SPA Navigation fallback — serves precached index.html offline for '/' and '/?bhajan=<slug>'
try {
  const navHandler = createHandlerBoundToURL('/index.html');
  const navRoute = new NavigationRoute(navHandler, {
    denylist: [/^\/api\//, /^\/audio\//, /^\/assets\//],
  });
  registerRoute(navRoute);
} catch {
  // In Vite dev mode, index.html is served dynamically by the dev server; fall back to NetworkFirst
  registerRoute(
    ({ request }) => request.mode === 'navigate',
    new NetworkFirst({
      cacheName: 'onlydevotional9-dev-pages-v1',
      networkTimeoutSeconds: 4,
      plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })],
    })
  );
}

// 3. Previously Visited Bhajans & Offline Temple Tours Virtual Endpoints (/offline-data/*)
registerRoute(
  ({ url }) => url.pathname.startsWith('/offline-data/'),
  async ({ request, url }) => {
    if (url.pathname.startsWith('/offline-data/temple-tour/')) {
      const tourCache = await caches.open(TEMPLE_TOURS_CACHE);
      const cachedTour = await tourCache.match(request);
      if (cachedTour) return cachedTour;
    }
    const cache = await caches.open(VISITED_BHAJANS_CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    return new Response(JSON.stringify({ error: 'Not cached offline' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }
);

// 4a. Audio Manifest always uses NetworkFirst so upgraded instrument masters propagate immediately
registerRoute(
  ({ url }) => url.pathname === '/audio/manifest.json',
  new NetworkFirst({
    cacheName: AUDIO_CACHE,
    networkTimeoutSeconds: 4,
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })],
  })
);

// 4b. Classical Solo Instrument Recordings (CacheFirst with versioned query URLs so updates bust cache cleanly)
registerRoute(
  ({ url }) =>
    (url.pathname.startsWith('/audio/') && url.pathname !== '/audio/manifest.json') ||
    url.pathname === '/api/audio/om',
  new CacheFirst({
    cacheName: AUDIO_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 40,
        maxAgeSeconds: 60 * 60 * 24 * 60, // 60 days
        purgeOnQuotaError: true,
      }),
    ],
  })
);

// 5. Images & Brand Logos (StaleWhileRevalidate)
registerRoute(
  ({ request }) => request.destination === 'image',
  new StaleWhileRevalidate({
    cacheName: IMAGES_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
        purgeOnQuotaError: true,
      }),
    ],
  })
);

// 6. Google Fonts Stylesheets & Webfont Files (CacheFirst for offline multilingual script rendering)
registerRoute(
  ({ url }) => url.origin === 'https://fonts.googleapis.com',
  new StaleWhileRevalidate({
    cacheName: GOOGLE_FONTS_STYLE_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 20,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
    ],
  })
);

registerRoute(
  ({ url }) => url.origin === 'https://fonts.gstatic.com',
  new CacheFirst({
    cacheName: GOOGLE_FONTS_WEB_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 40,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
    ],
  })
);

// 7. Read-only GET API calls (NetworkFirst with offline cache fallback)
registerRoute(
  ({ url, request }) =>
    request.method === 'GET' &&
    url.pathname.startsWith('/api/') &&
    !url.pathname.startsWith('/api/audio/proxy'),
  new NetworkFirst({
    cacheName: API_OFFLINE_CACHE,
    networkTimeoutSeconds: 5,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 60 * 24 * 14,
      }),
    ],
  })
);

// 8. Custom Service Worker Messaging for Visited Bhajans & Core Library Snapshot Caching
async function cacheBhajanRecord(
  bhajan: { id?: string; [key: string]: unknown },
  visitUrl?: string
): Promise<void> {
  if (!bhajan || typeof bhajan.id !== 'string' || !bhajan.id.trim()) return;
  const cache = await caches.open(VISITED_BHAJANS_CACHE);
  const recordUrl = `/offline-data/bhajan/${encodeURIComponent(bhajan.id)}.json`;
  const payload = JSON.stringify({
    ...bhajan,
    cachedAtMs: Date.now(),
  });
  await cache.put(
    new Request(recordUrl),
    new Response(payload, {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'X-Offline-Cached-At': String(Date.now()),
      },
    })
  );

  // Also keep the visited page shell cached if a visit URL was provided (only when not forced offline)
  const isForced = await readForcedOfflineConfig();
  if (visitUrl && !isForced) {
    try {
      const parsed = new URL(visitUrl);
      if (parsed.origin === self.location.origin) {
        const res = await fetch(parsed.href, { credentials: 'same-origin' });
        if (res.ok) {
          await cache.put(new Request(parsed.href), res.clone());
        }
      }
    } catch {
      // Offline or opaque response; JSON record above is already safely cached
    }
  }
}

swSelf.addEventListener('message', (rawEvent: unknown) => {
  const event = rawEvent as SwMessageEvent;
  const msg = event?.data;
  if (!msg || typeof msg.type !== 'string') return;

  if (msg.type === 'SKIP_WAITING') {
    void swSelf.skipWaiting();
    return;
  }

  if (msg.type === 'SET_FORCED_OFFLINE') {
    const enabled = Boolean(msg.enabled);
    const work = writeForcedOfflineConfig(enabled).then(() => {
      event.ports?.[0]?.postMessage({ forcedOffline: enabled });
    });
    event.waitUntil?.(work);
    return;
  }

  if (msg.type === 'WARM_OFFLINE_CACHE' && Array.isArray(msg.urls)) {
    const work = (async () => {
      const isForced = await readForcedOfflineConfig();
      if (isForced) return;
      const cache = await caches.open('onlydevotional9-dev-pages-v1');
      for (const rawUrl of msg.urls!.slice(0, 20)) {
        try {
          const parsed = new URL(rawUrl, self.location.origin);
          if (parsed.origin !== self.location.origin) continue;
          const res = await fetch(parsed.href, { credentials: 'same-origin' });
          if (res.ok) {
            await cache.put(new Request(parsed.href), res.clone());
          }
        } catch {
          // ignore individual asset fetch errors
        }
      }
      event.ports?.[0]?.postMessage({ warmed: true });
    })();
    event.waitUntil?.(work);
    return;
  }

  if (msg.type === 'CACHE_VISITED_BHAJAN' && msg.bhajan) {
    const work = cacheBhajanRecord(msg.bhajan, msg.url);
    event.waitUntil?.(work);
    return;
  }

  if (msg.type === 'CACHE_BHAJAN_BATCH' && Array.isArray(msg.bhajans)) {
    const work = (async () => {
      for (const item of msg.bhajans!.slice(0, 120)) {
        await cacheBhajanRecord(item);
      }
    })();
    event.waitUntil?.(work);
    return;
  }

  if (msg.type === 'CACHE_TEMPLE_TOUR' && msg.tour && typeof msg.tour.templeId === 'string') {
    const tourRecord = msg.tour;
    const imageUrls = Array.isArray(msg.imageUrls) ? msg.imageUrls : [];
    const work = (async () => {
      const cache = await caches.open(TEMPLE_TOURS_CACHE);
      const recordUrl = `/offline-data/temple-tour/${encodeURIComponent(tourRecord.templeId as string)}.json`;
      await cache.put(
        new Request(recordUrl),
        new Response(JSON.stringify(tourRecord), {
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        })
      );

      const isForced = await readForcedOfflineConfig();
      if (!isForced) {
        for (const rawUrl of imageUrls.slice(0, 24)) {
          try {
            const already = await cache.match(rawUrl);
            if (already) continue;
            const res = await fetch(rawUrl, {
              mode: 'no-cors',
              credentials: 'omit',
              referrerPolicy: 'no-referrer',
            });
            if (res.type === 'opaque' || res.ok) {
              await cache.put(rawUrl, res.clone());
            }
          } catch {
            // Skip unreachable image
          }
        }
      }
      event.ports?.[0]?.postMessage({ cachedTempleId: tourRecord.templeId });
    })();
    event.waitUntil?.(work);
    return;
  }

  if (msg.type === 'GET_OFFLINE_STATS') {
    const port = event.ports?.[0];
    if (!port) return;
    const work = (async () => {
      const cache = await caches.open(VISITED_BHAJANS_CACHE);
      const keys = await cache.keys();
      const bhajanCount = keys.filter((req) =>
        new URL(req.url).pathname.startsWith('/offline-data/bhajan/')
      ).length;
      const tourCache = await caches.open(TEMPLE_TOURS_CACHE);
      const tourKeys = await tourCache.keys();
      const templeTourCount = tourKeys.filter((req) =>
        new URL(req.url).pathname.startsWith('/offline-data/temple-tour/')
      ).length;
      const forced = await readForcedOfflineConfig();
      port.postMessage({
        cachedBhajans: bhajanCount,
        cachedTempleTours: templeTourCount,
        forcedOffline: forced,
      });
    })();
    event.waitUntil?.(work);
  }
});
