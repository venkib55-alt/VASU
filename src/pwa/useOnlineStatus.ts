import { useEffect, useState } from 'react';
import {
  getForcedOfflineMode,
  subscribeOfflineState,
} from './offlineLibrary';

export interface ConnectivityState {
  /** Effective online status: false whenever device is offline OR Go Offline mode is active */
  isOnline: boolean;
  /** Raw browser navigator.onLine status */
  browserOnline: boolean;
  /** User-toggled distraction-free 'Go Offline' mode */
  forcedOffline: boolean;
}

export function useConnectivityState(): ConnectivityState {
  const [browserOnline, setBrowserOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [forcedOffline, setForcedOffline] = useState<boolean>(() =>
    getForcedOfflineMode()
  );

  useEffect(() => {
    const handleOnline = () => setBrowserOnline(true);
    const handleOffline = () => setBrowserOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const unsubscribe = subscribeOfflineState((sync) => {
      setForcedOffline(sync.forcedOffline);
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      unsubscribe();
    };
  }, []);

  return {
    isOnline: browserOnline && !forcedOffline,
    browserOnline,
    forcedOffline,
  };
}

export function useOnlineStatus(): boolean {
  const { isOnline } = useConnectivityState();
  return isOnline;
}
