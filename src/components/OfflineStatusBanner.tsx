import { useEffect, useState } from 'react';
import { RefreshCw, Settings, Wifi, WifiOff, X } from 'lucide-react';
import { useConnectivityState } from '../pwa/useOnlineStatus';
import {
  applyServiceWorkerUpdate,
  getOfflineSyncState,
  setForcedOfflineMode,
  subscribeOfflineState,
  type OfflineSyncState,
} from '../pwa/offlineLibrary';

interface OfflineStatusBannerProps {
  coreLibraryCount: number;
  onOpenSettings?: () => void;
}

export function OfflineStatusBanner({
  coreLibraryCount,
  onOpenSettings,
}: OfflineStatusBannerProps) {
  const { isOnline, forcedOffline } = useConnectivityState();
  const [syncState, setSyncState] = useState<OfflineSyncState>(() =>
    getOfflineSyncState()
  );
  const [dismissedUpdate, setDismissedUpdate] = useState(false);

  useEffect(() => {
    return subscribeOfflineState(setSyncState);
  }, []);

  if (forcedOffline) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-4 left-4 z-40 max-w-md flex items-center gap-2.5 rounded-xl border border-[#B53708]/45 dark:border-[#E06A3B]/50 bg-[#F9F6F0]/95 dark:bg-[#1B1815]/95 backdrop-blur-sm px-3.5 py-2.5 text-xs text-[#1C1917] dark:text-[#F4EFE6] shadow-md"
      >
        <WifiOff className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
        <div className="min-w-0 leading-snug">
          <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            Go Offline Mode Active
          </p>
          <p className="text-[11px] text-[#57534E] dark:text-[#BDB5AA] truncate">
            Pure cached sanctuary · {coreLibraryCount} core bhajans offline
          </p>
        </div>
        <button
          type="button"
          onClick={() => void setForcedOfflineMode(false)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Wifi className="w-3 h-3" />
          <span>Go Online</span>
        </button>
        {onOpenSettings && (
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open Sanctuary Settings"
            className="p-1 text-[#78716C] hover:text-[#B53708] dark:hover:text-[#E06A3B] cursor-pointer shrink-0"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    );
  }

  if (!isOnline) {
    const visitedLabel =
      syncState.visitedCount > 0
        ? ` · ${syncState.visitedCount} visited bhajan${syncState.visitedCount === 1 ? '' : 's'} cached`
        : '';

    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-4 left-4 z-40 max-w-sm flex items-center gap-2.5 rounded-xl border border-[#B53708]/35 dark:border-[#E06A3B]/45 bg-[#F9F6F0]/95 dark:bg-[#1B1815]/95 backdrop-blur-sm px-3.5 py-2.5 text-xs text-[#1C1917] dark:text-[#F4EFE6] shadow-md"
      >
        <WifiOff className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
        <div className="min-w-0 leading-snug">
          <p className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
            Offline Mode
          </p>
          <p className="text-[11px] text-[#57534E] dark:text-[#BDB5AA] truncate">
            {coreLibraryCount} core bhajans{visitedLabel} available offline
          </p>
        </div>
      </div>
    );
  }

  if (syncState.updateAvailable && !dismissedUpdate) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-4 left-4 z-40 flex items-center gap-3 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white/95 dark:bg-[#1B1815]/95 backdrop-blur-sm px-3.5 py-2.5 text-xs shadow-md"
      >
        <span className="text-[#44403C] dark:text-[#D6CFC5]">
          Updated devotional library ready.
        </span>
        <button
          type="button"
          onClick={applyServiceWorkerUpdate}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Refresh</span>
        </button>
        <button
          type="button"
          onClick={() => setDismissedUpdate(true)}
          aria-label="Dismiss update notice"
          className="p-1 text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return null;
}
