import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  Loader2,
  Maximize2,
  Pause,
  Play,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import {
  removeOfflineTempleTour,
  resolveOfflinePhotoBlobUrls,
  saveTempleTourForOffline,
  type OfflineTempleTourRecord,
  type SaveTourProgress,
} from '../pwa/offlineTempleTours';

export interface TemplePhotoItem {
  fullUri: string;
  thumbUri: string;
  authorName: string;
  authorUri: string | null;
}

export interface TempleTourMetadata {
  state?: string;
  presidingDeity?: string;
  sacredSignificance?: string;
  formattedAddress?: string;
  rating?: number | null;
  userRatingCount?: number | null;
}

interface TemplePhotoGalleryProps {
  templeId: string;
  templeName: string;
  sanskritName: string;
  photos: TemplePhotoItem[];
  loading: boolean;
  googleMapsURI?: string | null;
  startTourNonce?: number;
  tourMetadata?: TempleTourMetadata;
  isOnline?: boolean;
  forcedOffline?: boolean;
  savedOfflineTour?: OfflineTempleTourRecord | null;
  onOfflineTourSaved?: (record: OfflineTempleTourRecord) => void;
  onOfflineTourRemoved?: (templeId: string) => void;
}

const VIRTUAL_TOUR_DELAY_MS = 5000;

export function TemplePhotoGallery({
  templeId,
  templeName,
  sanskritName,
  photos,
  loading,
  googleMapsURI,
  startTourNonce = 0,
  tourMetadata,
  isOnline = true,
  forcedOffline = false,
  savedOfflineTour = null,
  onOfflineTourSaved,
  onOfflineTourRemoved,
}: TemplePhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [virtualTourMode, setVirtualTourMode] = useState(false);
  const [isTourPlaying, setIsTourPlaying] = useState(false);
  const [timerTick, setTimerTick] = useState(0);
  const [savingOffline, setSavingOffline] = useState(false);
  const [saveProgress, setSaveProgress] = useState<SaveTourProgress | null>(null);
  const [offlineFeedback, setOfflineFeedback] = useState<string | null>(null);
  const [blobUrlMap, setBlobUrlMap] = useState<Record<string, string>>({});

  const railRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastTourNonceRef = useRef(startTourNonce);

  // Reset gallery position when switching temples
  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
    setOfflineFeedback(null);
    setTimerTick((t) => t + 1);
  }, [templeId]);

  // Clear previously failed URLs when connectivity or saved offline copy changes
  useEffect(() => {
    setFailedUrls({});
  }, [templeId, isOnline, savedOfflineTour?.savedAtMs]);

  // Prefer live photos when available; fall back seamlessly to saved offline tour photos
  const sourcePhotos = useMemo(() => {
    if (photos.length > 0) return photos;
    if (savedOfflineTour && savedOfflineTour.photos.length > 0) {
      return savedOfflineTour.photos;
    }
    return [];
  }, [photos, savedOfflineTour]);

  // Hydrate any IndexedDB-stored image Blobs so offline viewing works even without SW interception
  useEffect(() => {
    if (!savedOfflineTour || sourcePhotos.length === 0) {
      setBlobUrlMap({});
      return;
    }
    let cancelled = false;
    let revokeFn: (() => void) | null = null;

    void resolveOfflinePhotoBlobUrls(sourcePhotos).then(({ urlMap, revoke }) => {
      if (cancelled) {
        revoke();
        return;
      }
      revokeFn = revoke;
      setBlobUrlMap(urlMap);
    });

    return () => {
      cancelled = true;
      if (revokeFn) revokeFn();
    };
  }, [savedOfflineTour, sourcePhotos]);

  const validPhotos = useMemo(
    () => sourcePhotos.filter((p) => Boolean(p.fullUri) && !failedUrls[p.fullUri]),
    [sourcePhotos, failedUrls]
  );

  const canRunTour = validPhotos.length > 1;
  const safeIndex = validPhotos.length > 0 ? Math.min(activeIndex, validPhotos.length - 1) : 0;
  const currentPhoto = validPhotos[safeIndex] ?? null;
  const isSavedOffline = Boolean(savedOfflineTour);
  const usingOfflineCopy = (!isOnline || photos.length === 0) && isSavedOffline;

  // Start Virtual Tour when triggered from TeerthayatraTab header shortcut
  useEffect(() => {
    if (startTourNonce > lastTourNonceRef.current) {
      lastTourNonceRef.current = startTourNonce;
      if (canRunTour) {
        setVirtualTourMode(true);
        setIsTourPlaying(true);
        setTimerTick((t) => t + 1);
      }
    }
  }, [startTourNonce, canRunTour]);

  // Stop auto-cycling cleanly if fewer than 2 valid photos remain
  useEffect(() => {
    if (!canRunTour && isTourPlaying) {
      setIsTourPlaying(false);
    }
  }, [canRunTour, isTourPlaying]);

  // 5-second automatic photo cycling when Temple Virtual Tour is playing
  useEffect(() => {
    if (!virtualTourMode || !isTourPlaying || !canRunTour) return;
    const timeoutId = window.setTimeout(() => {
      setActiveIndex((prev) => (prev >= validPhotos.length - 1 ? 0 : prev + 1));
    }, VIRTUAL_TOUR_DELAY_MS);
    return () => window.clearTimeout(timeoutId);
  }, [virtualTourMode, isTourPlaying, canRunTour, validPhotos.length, safeIndex, timerTick]);

  // Keep active thumbnail smoothly centered inside horizontal filmstrip without scrolling the page
  useEffect(() => {
    if (!virtualTourMode) return;
    const rail = railRef.current;
    const activeThumb = thumbRefs.current[safeIndex];
    if (!rail || !activeThumb) return;
    const targetLeft =
      activeThumb.offsetLeft - rail.clientWidth / 2 + activeThumb.clientWidth / 2;
    rail.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [safeIndex, virtualTourMode]);

  const handlePrev = useCallback(() => {
    if (validPhotos.length <= 1) return;
    setActiveIndex((prev) => (prev <= 0 ? validPhotos.length - 1 : prev - 1));
    setTimerTick((t) => t + 1);
  }, [validPhotos.length]);

  const handleNext = useCallback(() => {
    if (validPhotos.length <= 1) return;
    setActiveIndex((prev) => (prev >= validPhotos.length - 1 ? 0 : prev + 1));
    setTimerTick((t) => t + 1);
  }, [validPhotos.length]);

  const handleSelectPhoto = (idx: number) => {
    setActiveIndex(idx);
    setTimerTick((t) => t + 1);
  };

  const handleToggleVirtualTourMode = () => {
    if (!canRunTour) return;
    if (virtualTourMode) {
      setVirtualTourMode(false);
      setIsTourPlaying(false);
    } else {
      setVirtualTourMode(true);
      setIsTourPlaying(true);
      setTimerTick((t) => t + 1);
    }
  };

  const handleTogglePlayPause = useCallback(() => {
    if (!canRunTour) return;
    if (!virtualTourMode) {
      setVirtualTourMode(true);
      setIsTourPlaying(true);
      setTimerTick((t) => t + 1);
      return;
    }
    setIsTourPlaying((prev) => {
      const next = !prev;
      if (next) setTimerTick((t) => t + 1);
      return next;
    });
  }, [canRunTour, virtualTourMode]);

  const handleDownloadTourForOffline = async () => {
    if (savingOffline || sourcePhotos.length === 0) return;
    if (!isOnline) {
      setOfflineFeedback(
        forcedOffline
          ? 'Disable Go Offline mode briefly to download new gallery photos for offline viewing.'
          : 'Connect to the internet briefly to download this tour for offline viewing.'
      );
      return;
    }

    setSavingOffline(true);
    setOfflineFeedback(null);
    setSaveProgress({ completed: 0, total: sourcePhotos.length * 2 });
    try {
      const record = await saveTempleTourForOffline(
        {
          templeId,
          templeName,
          sanskritName,
          state: tourMetadata?.state,
          presidingDeity: tourMetadata?.presidingDeity,
          sacredSignificance: tourMetadata?.sacredSignificance,
          formattedAddress: tourMetadata?.formattedAddress,
          rating: tourMetadata?.rating ?? null,
          userRatingCount: tourMetadata?.userRatingCount ?? null,
          googleMapsURI: googleMapsURI ?? null,
          photos: sourcePhotos,
        },
        (progress) => setSaveProgress(progress)
      );
      onOfflineTourSaved?.(record);
      setOfflineFeedback(
        `Saved ${record.photos.length} tour photos & temple guide for Go Offline mode.`
      );
    } catch {
      setOfflineFeedback('Could not save tour images right now. Please try again.');
    } finally {
      setSavingOffline(false);
      setSaveProgress(null);
    }
  };

  const handleRemoveOfflineTour = async () => {
    if (savingOffline) return;
    await removeOfflineTempleTour(templeId);
    onOfflineTourRemoved?.(templeId);
    setOfflineFeedback('Removed saved offline copy for this temple.');
  };

  const scrollRail = (direction: 'left' | 'right') => {
    const el = railRef.current;
    if (!el) return;
    const offset = direction === 'left' ? -280 : 280;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  // Keyboard navigation in lightbox (Escape, Left/Right arrows, Space to Pause/Play tour)
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === ' ' && canRunTour) {
        e.preventDefault();
        handleTogglePlayPause();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, canRunTour, handlePrev, handleNext, handleTogglePlayPause]);

  const markFailed = (uri: string) => {
    setFailedUrls((prev) => (prev[uri] ? prev : { ...prev, [uri]: true }));
  };

  const resolveSrc = (uri: string) => blobUrlMap[uri] || uri;

  const savedDateLabel = savedOfflineTour
    ? new Date(savedOfflineTour.savedAtMs).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <section className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF7F0] dark:bg-[#15120F] overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF3E6]/90 dark:bg-[#211B15] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Temple Architecture &amp; Sanctum Photo Gallery
              </h3>
              {usingOfflineCopy && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#DCFCE7] dark:bg-[#143321] text-[#166534] dark:text-[#86EFAC] border border-[#86EFAC]/60 dark:border-[#166534]">
                  <WifiOff className="w-3 h-3" />
                  <span>Offline Copy Active</span>
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
              {virtualTourMode
                ? isTourPlaying
                  ? `Temple Virtual Tour active · Smooth cross-fade every 5 seconds (${templeName})`
                  : `Temple Virtual Tour paused · Press Play to continue cycling through ${templeName}`
                : `Scroll through temple gopuram, mandapam & sanctum views of ${templeName}`}
            </p>
          </div>
        </div>

        {validPhotos.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {canRunTour && (
              <>
                <button
                  type="button"
                  onClick={handleToggleVirtualTourMode}
                  aria-pressed={virtualTourMode}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                    virtualTourMode
                      ? 'bg-gradient-to-r from-[#B53708] to-[#D97706] text-white border-[#D97706] shadow-xs'
                      : 'border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FFFDF9] dark:bg-[#191613] text-[#9A2E07] dark:text-[#F0B46B] hover:border-[#B53708]'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>{virtualTourMode ? 'Exit Virtual Tour' : 'Temple Virtual Tour'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleTogglePlayPause}
                  aria-label={isTourPlaying ? 'Pause Temple Virtual Tour' : 'Play Temple Virtual Tour'}
                  aria-pressed={isTourPlaying}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                    isTourPlaying
                      ? 'border-[#C69338] dark:border-[#8C6432] bg-[#FFF4DC] dark:bg-[#2B2014] text-[#9A3412] dark:text-[#FBD38D]'
                      : 'border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708] hover:text-[#B53708]'
                  }`}
                >
                  {isTourPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Play</span>
                    </>
                  )}
                </button>
              </>
            )}

            {/* Download Tour for Offline Button */}
            {isSavedOffline ? (
              <div className="inline-flex items-center rounded-lg border border-[#16A34A]/40 dark:border-[#22C55E]/40 bg-[#ECFDF5] dark:bg-[#12281C] overflow-hidden">
                <button
                  type="button"
                  onClick={() => void handleDownloadTourForOffline()}
                  disabled={savingOffline || !isOnline}
                  title={
                    isOnline
                      ? 'Saved for Go Offline mode — click to refresh cached tour images'
                      : 'Saved and ready for Go Offline mode'
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold text-[#15803D] dark:text-[#86EFAC] hover:bg-[#DCFCE7] dark:hover:bg-[#183826] disabled:opacity-75 transition-colors cursor-pointer"
                >
                  {savingOffline ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>
                        Saving {saveProgress ? `${saveProgress.completed}/${saveProgress.total}` : '...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Saved for Offline</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void handleRemoveOfflineTour()}
                  disabled={savingOffline}
                  aria-label={`Remove saved offline tour for ${templeName}`}
                  title="Remove offline copy"
                  className="px-2 py-1.5 border-l border-[#16A34A]/30 dark:border-[#22C55E]/30 text-[#15803D] dark:text-[#86EFAC] hover:text-[#B91C1C] dark:hover:text-[#FCA5A5] hover:bg-[#FEE2E2]/60 dark:hover:bg-[#3B1818]/60 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void handleDownloadTourForOffline()}
                disabled={savingOffline || !isOnline}
                title={
                  isOnline
                    ? 'Cache all gallery images and temple tour details for Go Offline mode'
                    : 'Connect online briefly to download this tour for offline viewing'
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border border-[#0F766E]/45 dark:border-[#14B8A6]/45 bg-[#F0FDFA] dark:bg-[#112725] text-[#0F766E] dark:text-[#5EEAD4] hover:bg-[#CCFBF1] dark:hover:bg-[#173634] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {savingOffline ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>
                      Saving {saveProgress ? `${saveProgress.completed}/${saveProgress.total}` : '...'}
                    </span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Tour for Offline</span>
                  </>
                )}
              </button>
            )}

            <span className="text-xs font-semibold tabular-nums text-[#57534E] dark:text-[#BDB5AA]">
              {safeIndex + 1} / {validPhotos.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand temple photograph"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Full View</span>
            </button>
          </div>
        )}
      </div>

      {/* Gallery Body */}
      <div className="p-4 space-y-3.5">
        {offlineFeedback && (
          <div className="rounded-lg border border-[#16A34A]/35 dark:border-[#22C55E]/35 bg-[#ECFDF5] dark:bg-[#12281C] px-3 py-2 text-xs text-[#166534] dark:text-[#86EFAC] flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{offlineFeedback}</span>
            </span>
            <button
              type="button"
              onClick={() => setOfflineFeedback(null)}
              aria-label="Dismiss offline status message"
              className="opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {loading && validPhotos.length === 0 ? (
          <div className="h-56 sm:h-64 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F3ECE0] dark:bg-[#1C1814] flex flex-col items-center justify-center gap-2 text-xs text-[#6B6257] dark:text-[#A89E91]">
            <Loader2 className="w-5 h-5 animate-spin text-[#B53708] dark:text-[#E06A3B]" />
            <span>Loading sacred architecture photographs for {templeName}...</span>
          </div>
        ) : currentPhoto ? (
          <>
            {/* Featured High-Resolution Stage with Stacked Soft Cross-Fade Layers */}
            <div
              className={`relative rounded-xl overflow-hidden border bg-[#1C1917] aspect-[16/9] max-h-[420px] w-full group transition-colors duration-500 ${
                virtualTourMode
                  ? 'border-[#D97706] dark:border-[#B45309] shadow-md'
                  : 'border-[#E4DDD0] dark:border-[#2C2722]'
              }`}
            >
              {validPhotos.map((photo, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <img
                    key={photo.fullUri}
                    src={resolveSrc(photo.fullUri)}
                    alt={`${templeName} — architecture and sanctum view ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    onError={() => markFailed(photo.fullUri)}
                    onClick={() => {
                      if (isActive) setLightboxOpen(true);
                    }}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                      isActive
                        ? 'opacity-100 z-10 cursor-zoom-in'
                        : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              {/* Subtle top & bottom gradient scrims for legibility */}
              {virtualTourMode && (
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 z-20 bg-gradient-to-b from-black/65 via-black/25 to-transparent" />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

              {/* Virtual Tour Top Overlay Bar (Mode label + quick Pause/Play toggle) */}
              {virtualTourMode && canRunTour && (
                <div className="absolute inset-x-3 top-2.5 z-30 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-xs border border-amber-400/40 text-[11px] font-medium text-amber-100">
                    <Compass className="w-3.5 h-3.5 text-amber-300" />
                    <span>
                      Temple Virtual Tour · {isTourPlaying ? 'Auto-cycling (5s)' : 'Paused'}
                      {usingOfflineCopy ? ' · Offline' : ''}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTogglePlayPause();
                    }}
                    aria-label={isTourPlaying ? 'Pause virtual tour' : 'Resume virtual tour'}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/65 hover:bg-black/85 border border-white/20 text-[11px] font-semibold text-white backdrop-blur-xs transition-colors cursor-pointer"
                  >
                    {isTourPlaying ? (
                      <>
                        <Pause className="w-3 h-3 fill-current text-amber-300" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 fill-current text-amber-300" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Left / Right Overlay Controls */}
              {validPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    aria-label="Previous temple photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    aria-label="Next temple photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Caption & Mandatory Google Maps Photographer Attribution */}
              <div className="absolute inset-x-3 bottom-3 z-30 flex flex-wrap items-end justify-between gap-2 text-white">
                <div className="min-w-0">
                  <p className="font-serif text-sm font-semibold leading-tight truncate drop-shadow-xs">
                    {templeName}
                  </p>
                  <p className="text-[11px] text-white/80 truncate">{sanskritName}</p>
                </div>

                <div className="text-[11px] text-white/90 bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-md">
                  Photo:{' '}
                  {currentPhoto.authorUri ? (
                    <a
                      href={currentPhoto.authorUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#FBD38D]"
                    >
                      {currentPhoto.authorName}
                    </a>
                  ) : (
                    <span>{currentPhoto.authorName}</span>
                  )}
                </div>
              </div>

              {/* Smooth 5-Second Virtual Tour Progress Indicator */}
              {virtualTourMode && canRunTour && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 z-30 bg-white/20 overflow-hidden"
                >
                  <div
                    key={`${templeId}-${safeIndex}-${timerTick}`}
                    className={`h-full w-full bg-gradient-to-r from-[#D97706] via-[#FBBF24] to-[#FEF08A] temple-tour-progress-bar ${
                      isTourPlaying ? '' : 'temple-tour-progress-paused'
                    }`}
                  />
                </div>
              )}
            </div>

            {/* Horizontally Scrollable Thumbnail Filmstrip */}
            {validPhotos.length > 1 && (
              <div className="relative flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail('left')}
                  aria-label="Scroll thumbnails left"
                  className="hidden sm:flex w-8 h-8 rounded-lg border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708] hover:text-[#B53708] items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div
                  ref={railRef}
                  className="flex gap-2.5 overflow-x-auto pb-1.5 snap-x snap-mandatory flex-1"
                  aria-label={`${templeName} photo thumbnails`}
                >
                  {validPhotos.map((photo, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={photo.fullUri}
                        ref={(el) => {
                          thumbRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => handleSelectPhoto(idx)}
                        aria-label={`View photo ${idx + 1} of ${templeName}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`relative shrink-0 w-28 sm:w-32 h-20 rounded-lg overflow-hidden snap-start border-2 transition-all cursor-pointer ${
                          isActive
                            ? 'border-[#B53708] dark:border-[#E06A3B] opacity-100 shadow-xs'
                            : 'border-transparent opacity-75 hover:opacity-100 hover:border-[#C69338]'
                        }`}
                      >
                        <img
                          src={resolveSrc(photo.thumbUri)}
                          alt={`${templeName} thumbnail ${idx + 1}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => markFailed(photo.fullUri)}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/60 text-[10px] font-semibold tabular-nums text-white">
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => scrollRail('right')}
                  aria-label="Scroll thumbnails right"
                  className="hidden sm:flex w-8 h-8 rounded-lg border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708] hover:text-[#B53708] items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#78716C] dark:text-[#A8A095]">
              <span>
                {isSavedOffline
                  ? `Saved offline (${savedOfflineTour?.photos.length ?? validPhotos.length} photos${savedDateLabel ? ` · ${savedDateLabel}` : ''}) · Ready in Go Offline mode`
                  : 'Imagery provided via Google Maps Places'}
              </span>
              {googleMapsURI && isOnline && (
                <a
                  href={googleMapsURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline"
                >
                  <span>Browse more photos on Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-6 text-center space-y-2">
            {!isOnline ? (
              <>
                <WifiOff className="w-6 h-6 mx-auto text-[#B53708] dark:text-[#E06A3B]" />
                <p className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {forcedOffline
                    ? 'Tour Not Saved for Go Offline Mode Yet'
                    : 'Offline — Tour Not Downloaded Yet'}
                </p>
                <p className="text-xs text-[#6B6257] dark:text-[#A89E91] max-w-md mx-auto">
                  {forcedOffline
                    ? 'Disable Go Offline mode briefly in Settings to load this temple gallery and click "Download Tour for Offline", or select a temple marked "Saved Offline" in the list.'
                    : 'Reconnect briefly to download this temple’s Virtual Tour for offline viewing, or open a temple marked "Saved Offline".'}
                </p>
              </>
            ) : (
              <>
                <Camera className="w-6 h-6 mx-auto text-[#B53708] dark:text-[#E06A3B]" />
                <p className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Temple Photographs Loading or Unavailable
                </p>
                <p className="text-xs text-[#6B6257] dark:text-[#A89E91] max-w-md mx-auto">
                  Live sanctum and architecture photographs appear once the shrine resolves on Google Maps.
                </p>
                {googleMapsURI && (
                  <a
                    href={googleMapsURI}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline"
                  >
                    <span>View {templeName} Photos on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Viewer with Soft Cross-Fade & Virtual Tour Controls */}
      {lightboxOpen && currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${templeName} full photo gallery viewer`}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-xs flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex flex-wrap items-center justify-between gap-2 text-white">
              <div>
                <p className="font-serif text-base sm:text-lg font-semibold">{templeName}</p>
                <p className="text-xs text-white/75 tabular-nums">
                  Photo {safeIndex + 1} of {validPhotos.length}
                  {virtualTourMode
                    ? isTourPlaying
                      ? ' · Virtual Tour Playing (5s)'
                      : ' · Virtual Tour Paused'
                    : ''}
                  {usingOfflineCopy ? ' · Offline Copy' : ''} · Credit:{' '}
                  {currentPhoto.authorUri ? (
                    <a
                      href={currentPhoto.authorUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#FBD38D]"
                    >
                      {currentPhoto.authorName}
                    </a>
                  ) : (
                    currentPhoto.authorName
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {canRunTour && (
                  <button
                    type="button"
                    onClick={handleTogglePlayPause}
                    aria-label={isTourPlaying ? 'Pause Temple Virtual Tour' : 'Play Temple Virtual Tour'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    {isTourPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current text-amber-300" />
                        <span>Pause Tour</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current text-amber-300" />
                        <span>Play Tour</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close photo viewer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative w-full h-[72vh] rounded-xl overflow-hidden bg-black/40 flex items-center justify-center">
              {validPhotos.map((photo, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <img
                    key={photo.fullUri}
                    src={resolveSrc(photo.fullUri)}
                    alt={`${templeName} — expanded view ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    aria-hidden={!isActive}
                    className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ease-in-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              {validPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {virtualTourMode && canRunTour && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 z-20 bg-white/20 overflow-hidden"
                >
                  <div
                    key={`lb-${templeId}-${safeIndex}-${timerTick}`}
                    className={`h-full w-full bg-gradient-to-r from-[#D97706] via-[#FBBF24] to-[#FEF08A] temple-tour-progress-bar ${
                      isTourPlaying ? '' : 'temple-tour-progress-paused'
                    }`}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
