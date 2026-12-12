import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Database,
  EyeOff,
  Globe,
  Loader2,
  Lock,
  Moon,
  RefreshCw,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import type { SiteVisibility } from '../types';
import {
  getOfflineCacheSummary,
  getOfflineSyncState,
  setForcedOfflineMode,
  subscribeOfflineState,
  warmDevotionalOfflineCache,
  type OfflineCacheSummary,
  type OfflineSyncState,
} from '../pwa/offlineLibrary';
import { useConnectivityState } from '../pwa/useOnlineStatus';
import { PWAInstallButton } from './PWAInstallButton';

interface AppSettingsPanelProps {
  open: boolean;
  onClose: () => void;
  coreLibraryCount: number;
  darkMode: boolean;
  readingFocus: boolean;
  isOwner: boolean;
  siteVisibility: SiteVisibility;
  onToggleDarkMode: () => void;
  onToggleReadingFocus: () => void;
  onOpenSacredIcons: () => void;
  onOpenOwnerControls: () => void;
  onOwnerSignIn: () => void;
}

export function AppSettingsPanel({
  open,
  onClose,
  coreLibraryCount,
  darkMode,
  readingFocus,
  isOwner,
  siteVisibility,
  onToggleDarkMode,
  onToggleReadingFocus,
  onOpenSacredIcons,
  onOpenOwnerControls,
  onOwnerSignIn,
}: AppSettingsPanelProps) {
  const { browserOnline, forcedOffline } = useConnectivityState();
  const [syncState, setSyncState] = useState<OfflineSyncState>(() =>
    getOfflineSyncState()
  );
  const [cacheSummary, setCacheSummary] = useState<OfflineCacheSummary>({
    visitedBhajans: syncState.visitedCount,
    cachedAssets: 0,
    cacheBuckets: 0,
  });
  const [togglingOffline, setTogglingOffline] = useState(false);
  const [warmingCache, setWarmingCache] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    return subscribeOfflineState(setSyncState);
  }, []);

  useEffect(() => {
    if (!open) return;
    let active = true;
    void getOfflineCacheSummary().then((summary) => {
      if (active) setCacheSummary(summary);
    });
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      active = false;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose, forcedOffline]);

  if (!open) return null;

  const handleToggleGoOffline = async () => {
    if (togglingOffline) return;
    const next = !forcedOffline;
    setTogglingOffline(true);
    setStatusMessage(null);
    try {
      await setForcedOfflineMode(next);
      const summary = await getOfflineCacheSummary();
      setCacheSummary(summary);
      setStatusMessage(
        next
          ? 'Go Offline mode enabled. The sanctuary is now serving strictly cached content.'
          : 'Reconnected. Live devotional updates and cloud features are restored.'
      );
    } finally {
      setTogglingOffline(false);
    }
  };

  const handleWarmCache = async () => {
    if (warmingCache || forcedOffline || !browserOnline) return;
    setWarmingCache(true);
    setStatusMessage(null);
    try {
      const summary = await warmDevotionalOfflineCache();
      setCacheSummary(summary);
      setStatusMessage(
        `Offline cache refreshed (${summary.cachedAssets} assets ready for distraction-free devotion).`
      );
    } finally {
      setWarmingCache(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Sanctuary Settings"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-[#FFFDF9] dark:bg-[#171411] border-l border-[#E4DDD0] dark:border-[#2C2722] shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Settings className="w-5 h-5 text-[#B53708] dark:text-[#E06A3B]" />
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Sanctuary Settings
              </h2>
              <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                Offline devotion, PWA cache &amp; display preferences
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Settings"
            className="p-2 rounded-xl text-[#57534E] dark:text-[#A8A095] hover:bg-[#F2EDE3] dark:hover:bg-[#26211C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Settings Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Primary Section: 'Go Offline' Mode (Distraction-Free PWA Cache-Only Toggle) */}
          <section className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {forcedOffline ? (
                    <WifiOff className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                  ) : (
                    <Wifi className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80] shrink-0" />
                  )}
                  <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Go Offline Mode
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA]">
                  Force the PWA to use only cached content—even when Wi-Fi or mobile data is connected—for a pure, distraction-free devotional experience.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={forcedOffline}
                aria-label="Toggle Go Offline Mode"
                disabled={togglingOffline}
                onClick={handleToggleGoOffline}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] disabled:opacity-60 ${
                  forcedOffline
                    ? 'bg-[#B53708] border-[#B53708] dark:bg-[#C94414] dark:border-[#C94414]'
                    : 'bg-[#E4DDD0] border-[#D6CFC5] dark:bg-[#2C2722] dark:border-[#3D362F]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                    forcedOffline ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Active Mode Explanation Strip */}
            <div
              className={`rounded-xl border px-3.5 py-2.5 text-xs flex items-start gap-2.5 ${
                forcedOffline
                  ? 'border-[#B53708]/35 bg-[#B53708]/8 dark:bg-[#E06A3B]/12 text-[#7A2306] dark:text-[#FDE68A]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#57534E] dark:text-[#BDB5AA]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#B53708] dark:text-[#E06A3B]" />
              <div className="space-y-0.5">
                <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {forcedOffline
                    ? 'Pure Offline Sanctuary Active'
                    : browserOnline
                      ? 'Online · Smart Offline Caching Ready'
                      : 'Device Network Offline · Serving Cached Library'}
                </p>
                <p className="leading-relaxed">
                  {forcedOffline
                    ? 'All Service Worker fetches and cloud sync are paused. Only your cached bhajans, scriptures, Panchangam, Japa Mala, and audio assets are served.'
                    : 'Turn on Go Offline before meditation, puja, or chanting to silence all background network requests.'}
                </p>
              </div>
            </div>

            {/* Cache Inventory Metrics */}
            <dl className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722] text-center">
              <div className="rounded-xl bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0]/80 dark:border-[#2C2722] px-2.5 py-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Core Hymns
                </dt>
                <dd className="mt-0.5 font-serif text-lg font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                  {coreLibraryCount}
                </dd>
              </div>
              <div className="rounded-xl bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0]/80 dark:border-[#2C2722] px-2.5 py-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Saved Reads
                </dt>
                <dd className="mt-0.5 font-serif text-lg font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                  {cacheSummary.visitedBhajans}
                </dd>
              </div>
              <div className="rounded-xl bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0]/80 dark:border-[#2C2722] px-2.5 py-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Cached Files
                </dt>
                <dd className="mt-0.5 font-serif text-lg font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                  {cacheSummary.cachedAssets}
                </dd>
              </div>
            </dl>

            {/* Preload / Refresh Offline Cache Action */}
            <button
              type="button"
              onClick={handleWarmCache}
              disabled={warmingCache || forcedOffline || !browserOnline}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] disabled:opacity-45 cursor-pointer transition-colors"
            >
              {warmingCache ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B53708] dark:text-[#E06A3B]" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              )}
              <span>
                {forcedOffline
                  ? 'Go Online to Refresh Offline Cache'
                  : warmingCache
                    ? 'Caching Devotional Assets...'
                    : 'Prepare & Refresh Offline Cache'}
              </span>
            </button>

            {statusMessage && (
              <p className="text-xs text-[#15803D] dark:text-[#4ADE80] flex items-start gap-1.5 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{statusMessage}</span>
              </p>
            )}
          </section>

          {/* Sanctuary Display & Focus Preferences */}
          <section className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Sanctuary Display &amp; Focus
            </h3>

            <button
              type="button"
              onClick={onToggleDarkMode}
              className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]/60 text-left cursor-pointer transition-colors"
            >
              <span className="flex items-center gap-2.5 text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                {darkMode ? (
                  <Moon className="w-4 h-4 text-[#E06A3B]" />
                ) : (
                  <Sun className="w-4 h-4 text-[#B53708]" />
                )}
                <span>{darkMode ? 'Evening Dark Sanctuary' : 'Warm Parchment Light'}</span>
              </span>
              <span className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B]">
                Switch
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleReadingFocus}
              className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]/60 text-left cursor-pointer transition-colors"
            >
              <span className="flex items-center gap-2.5 text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                <BookOpen className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                <span>Reading Focus Mode</span>
              </span>
              <span className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B]">
                {readingFocus ? 'On' : 'Off'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSacredIcons();
              }}
              className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]/60 text-left cursor-pointer transition-colors"
            >
              <span className="flex items-center gap-2.5 text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                <Sparkles className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                <span>Sacred Background Emblems &amp; Theme</span>
              </span>
              <span className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B]">
                Open →
              </span>
            </button>
          </section>

          {/* Owner Website Controls (Update / Refresh / Public) */}
          <section className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Owner Website Controls
              </h3>
              {isOwner && (
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                    siteVisibility === 'public'
                      ? 'text-[#15803D] dark:text-[#4ADE80]'
                      : 'text-[#B53708] dark:text-[#FDBA74]'
                  }`}
                >
                  {siteVisibility === 'public' ? (
                    <Globe className="w-3 h-3" />
                  ) : (
                    <EyeOff className="w-3 h-3" />
                  )}
                  {siteVisibility === 'public' ? 'Public Live' : 'Private Mode'}
                </span>
              )}
            </div>

            {isOwner ? (
              <>
                <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA]">
                  Update webpage details, push a live refresh to all visitors, or toggle Public
                  visibility at any time.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenOwnerControls();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Open Update / Refresh / Public Controls</span>
                </button>
              </>
            ) : (
              <>
                <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA]">
                  Site owner access to update webpage settings, refresh visitor caches, and manage
                  Public publishing.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOwnerSignIn();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                  <span>Owner Sign-In (Update / Publish Site)</span>
                </button>
              </>
            )}
          </section>

          {/* Standalone App Install & Offline Capabilities Note */}
          <section className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/80 dark:bg-[#141210]/80 p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              <Database className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              <span>Offline Sanctuary Capabilities</span>
            </div>
            <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA]">
              Works 100% offline in Go Offline mode: all {coreLibraryCount} core bhajans, Bhagavad Gita, Vedas &amp; Puranas scriptures, Rasi Phalalu, Daily Panchangam, Rasi &amp; Nakshatra calculator, 108-bead Japa Mala counter, Numerology, and Ratna Shastra guides.
            </p>
            <div className="pt-1">
              <PWAInstallButton />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
