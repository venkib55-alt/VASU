import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Globe,
  Loader2,
  Lock,
  Megaphone,
  Pencil,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BLUEPRINT_LIMITS,
  type SiteBranding,
  type SitePublishState,
  type SiteVisibility,
} from '../types';

export interface OwnerSiteUpdatePayload {
  visibility: SiteVisibility;
  announcement: string;
  maintenanceNote: string;
  releaseVersion: string;
  brandHandle: string;
  tagline: string;
  bumpRefresh: boolean;
}

interface OwnerSiteControlModalProps {
  open: boolean;
  onClose: () => void;
  isOwner: boolean;
  ownerEmail?: string | null;
  branding: SiteBranding;
  publishState: SitePublishState;
  onOwnerSignIn: () => Promise<void> | void;
  onOpenLogoEditor: () => void;
  onSaveSiteUpdate: (payload: OwnerSiteUpdatePayload) => Promise<void>;
  onQuickMakePublic: () => Promise<void>;
  onRefreshWebpageForAll: () => Promise<void>;
  onRefreshLocalCacheOnly: () => Promise<string>;
}

function formatTimestamp(ms: number): string {
  if (!ms || !Number.isFinite(ms)) return 'Not published yet';
  try {
    return new Date(ms).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return 'Recently updated';
  }
}

export function OwnerSiteControlModal({
  open,
  onClose,
  isOwner,
  ownerEmail,
  branding,
  publishState,
  onOwnerSignIn,
  onOpenLogoEditor,
  onSaveSiteUpdate,
  onQuickMakePublic,
  onRefreshWebpageForAll,
  onRefreshLocalCacheOnly,
}: OwnerSiteControlModalProps) {
  const [visibility, setVisibility] = useState<SiteVisibility>(publishState.visibility);
  const [announcement, setAnnouncement] = useState(publishState.announcement);
  const [maintenanceNote, setMaintenanceNote] = useState(publishState.maintenanceNote);
  const [releaseVersion, setReleaseVersion] = useState(publishState.releaseVersion || 'v1.0');
  const [brandHandle, setBrandHandle] = useState(branding.brandHandle);
  const [tagline, setTagline] = useState(branding.tagline);
  const [notifyVisitors, setNotifyVisitors] = useState(true);

  const [saving, setSaving] = useState(false);
  const [makingPublic, setMakingPublic] = useState(false);
  const [refreshingAll, setRefreshingAll] = useState(false);
  const [refreshingCache, setRefreshingCache] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  useEffect(() => {
    if (!open) return;
    setVisibility(publishState.visibility);
    setAnnouncement(publishState.announcement);
    setMaintenanceNote(publishState.maintenanceNote);
    setReleaseVersion(publishState.releaseVersion || 'v1.0');
    setBrandHandle(branding.brandHandle);
    setTagline(branding.tagline);
    setNotifyVisitors(true);
    setFeedback(null);
  }, [open, publishState, branding]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving && !refreshingAll) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose, saving, refreshingAll]);

  if (!open) return null;

  const publicUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://onlydevotional9.web.app';

  const handleCopyPublicUrl = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handleOwnerLogin = async () => {
    if (signingIn) return;
    setSigningIn(true);
    setFeedback(null);
    try {
      await onOwnerSignIn();
    } catch {
      setFeedback({
        type: 'error',
        text: 'Could not complete owner sign-in. Please verify your owner Google account.',
      });
    } finally {
      setSigningIn(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOwner || saving) return;

    const cleanHandle = brandHandle.trim().slice(0, BLUEPRINT_LIMITS.brandHandle.max);
    const cleanTagline = tagline.trim().slice(0, BLUEPRINT_LIMITS.tagline.max);
    const cleanAnnouncement = announcement
      .trim()
      .slice(0, BLUEPRINT_LIMITS.siteAnnouncement.max);
    const cleanMaintenance = maintenanceNote
      .trim()
      .slice(0, BLUEPRINT_LIMITS.siteMaintenanceNote.max);
    const cleanVersion =
      releaseVersion.trim().slice(0, BLUEPRINT_LIMITS.siteReleaseVersion.max) || 'v1.0';

    if (!cleanHandle) {
      setFeedback({ type: 'error', text: 'Website handle cannot be empty.' });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      await onSaveSiteUpdate({
        visibility,
        announcement: cleanAnnouncement,
        maintenanceNote: cleanMaintenance,
        releaseVersion: cleanVersion,
        brandHandle: cleanHandle,
        tagline: cleanTagline,
        bumpRefresh: notifyVisitors,
      });
      setFeedback({
        type: 'success',
        text:
          visibility === 'public'
            ? 'Webpage updated and published publicly. Live visitors now see your latest changes.'
            : 'Webpage updated and saved in Private maintenance mode.',
      });
    } catch {
      setFeedback({
        type: 'error',
        text: 'Unable to publish site update. Please check your connection and owner sign-in.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleOneClickMakePublic = async () => {
    if (!isOwner || makingPublic) return;
    setMakingPublic(true);
    setFeedback(null);
    try {
      await onQuickMakePublic();
      setVisibility('public');
      setFeedback({
        type: 'success',
        text: 'Webpage is now Public and live for all devotees.',
      });
    } catch {
      setFeedback({
        type: 'error',
        text: 'Failed to switch webpage to Public. Please try again.',
      });
    } finally {
      setMakingPublic(false);
    }
  };

  const handleRefreshAllVisitors = async () => {
    if (!isOwner || refreshingAll) return;
    setRefreshingAll(true);
    setFeedback(null);
    try {
      await onRefreshWebpageForAll();
    } catch {
      setRefreshingAll(false);
      setFeedback({
        type: 'error',
        text: 'Could not complete webpage refresh. Please try again.',
      });
    }
  };

  const handleRefreshCacheInPlace = async () => {
    if (!isOwner || refreshingCache) return;
    setRefreshingCache(true);
    setFeedback(null);
    try {
      const msg = await onRefreshLocalCacheOnly();
      setFeedback({ type: 'success', text: msg });
    } catch {
      setFeedback({
        type: 'error',
        text: 'Could not refresh local cache right now.',
      });
    } finally {
      setRefreshingCache(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Owner Website Control Center"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving && !refreshingAll) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] rounded-2xl bg-[#FFFDF9] dark:bg-[#171411] border border-[#E4DDD0] dark:border-[#2C2722] shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between gap-3 bg-[#F9F5EC]/90 dark:bg-[#1C1814]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#B53708] dark:bg-[#C94414] text-white flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                Owner Website Control Center
              </h2>
              <p className="text-xs text-[#78716C] dark:text-[#A8A095] truncate">
                Update webpage, refresh live cache &amp; manage Public visibility
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving || refreshingAll}
            aria-label="Close Owner Control Center"
            className="p-2 rounded-xl text-[#57534E] dark:text-[#A8A095] hover:bg-[#EFE8DB] dark:hover:bg-[#26211C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] transition-colors cursor-pointer disabled:opacity-40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!isOwner ? (
            <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#B53708]/10 dark:bg-[#E06A3B]/15 text-[#B53708] dark:text-[#E06A3B] flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Owner Verification Required
                </h3>
                <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] max-w-md mx-auto leading-relaxed">
                  Sign in with the verified site owner Google account to update webpage details,
                  refresh cached assets for visitors, or toggle Public visibility.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOwnerLogin}
                disabled={signingIn}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors cursor-pointer disabled:opacity-60"
              >
                {signingIn ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ShieldCheck className="w-4 h-4" />
                )}
                <span>{signingIn ? 'Signing in...' : 'Sign In as Website Owner'}</span>
              </button>
            </div>
          ) : (
            <>
              {/* Live Publication Status & Quick Public Action */}
              <section
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  publishState.visibility === 'public'
                    ? 'border-[#15803D]/35 bg-[#15803D]/6 dark:border-[#4ADE80]/30 dark:bg-[#4ADE80]/8'
                    : 'border-[#B53708]/40 bg-[#B53708]/8 dark:border-[#E06A3B]/40 dark:bg-[#E06A3B]/12'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                        publishState.visibility === 'public'
                          ? 'text-[#15803D] dark:text-[#4ADE80]'
                          : 'text-[#B53708] dark:text-[#FDBA74]'
                      }`}
                    >
                      {publishState.visibility === 'public' ? (
                        <Globe className="w-3.5 h-3.5" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" />
                      )}
                      {publishState.visibility === 'public'
                        ? 'Webpage is Public (Live)'
                        : 'Webpage is Private (Maintenance)'}
                    </span>
                    <span className="text-xs text-[#78716C] dark:text-[#A8A095]">
                      · {publishState.releaseVersion || 'v1.0'} · Build #{publishState.refreshNonce}
                    </span>
                  </div>
                  <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                    Last published: {formatTimestamp(publishState.publishedAtMs || publishState.updatedAtMs)}
                    {ownerEmail ? ` · Owner: ${ownerEmail}` : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {publishState.visibility !== 'public' && (
                    <button
                      type="button"
                      onClick={handleOneClickMakePublic}
                      disabled={makingPublic}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#15803D] text-white hover:bg-[#166534] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {makingPublic ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Rocket className="w-3.5 h-3.5" />
                      )}
                      <span>Make Public Now</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyPublicUrl}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#D9C7A7] dark:border-[#3A332C] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer"
                  >
                    {copiedUrl ? (
                      <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                    )}
                    <span>{copiedUrl ? 'Public Link Copied' : 'Copy Public URL'}</span>
                  </button>
                </div>
              </section>

              {/* Feedback Strip */}
              {feedback && (
                <div
                  className={`rounded-xl border px-4 py-3 text-xs flex items-start gap-2.5 ${
                    feedback.type === 'success'
                      ? 'border-[#15803D]/35 bg-[#15803D]/10 text-[#14532D] dark:text-[#86EFAC]'
                      : 'border-[#DC2626]/35 bg-[#DC2626]/10 text-[#991B1B] dark:text-[#FCA5A5]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{feedback.text}</span>
                </div>
              )}

              {/* Quick Refresh Actions */}
              <section className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                      <span>Refresh Webpage</span>
                    </h3>
                    <p className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      Broadcast a live refresh signal to active visitors, clear stale webpage caches
                      (while preserving downloaded offline Temple Virtual Tours), and reload fresh
                      content.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleRefreshAllVisitors}
                    disabled={refreshingAll || saving}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {refreshingAll ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <RefreshCw className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {refreshingAll
                        ? 'Refreshing & Reloading...'
                        : 'Refresh Webpage for All Visitors'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRefreshCacheInPlace}
                    disabled={refreshingCache || refreshingAll}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {refreshingCache ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B53708] dark:text-[#E06A3B]" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                    )}
                    <span>
                      {refreshingCache ? 'Warming Live Cache...' : 'Refresh Live Cache Only'}
                    </span>
                  </button>
                </div>
              </section>

              {/* Update Webpage & Public Visibility Form */}
              <form
                onSubmit={handleSave}
                className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                    <span>Update &amp; Publish Webpage</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenLogoEditor();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit Logo &amp; Default Sound</span>
                  </button>
                </div>

                {/* Visibility Toggle Cards */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                    Webpage Visibility
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setVisibility('public')}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        visibility === 'public'
                          ? 'border-[#15803D] bg-[#15803D]/8 dark:border-[#4ADE80] dark:bg-[#4ADE80]/10'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/60 dark:bg-[#141210] hover:border-[#B53708]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          <Eye className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80]" />
                          Public Webpage
                        </span>
                        {visibility === 'public' && (
                          <Check className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80]" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                        Open and accessible to every visitor immediately.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setVisibility('private')}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        visibility === 'private'
                          ? 'border-[#B53708] bg-[#B53708]/8 dark:border-[#E06A3B] dark:bg-[#E06A3B]/12'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/60 dark:bg-[#141210] hover:border-[#B53708]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          <EyeOff className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                          Private (Updating)
                        </span>
                        {visibility === 'private' && (
                          <Check className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                        Only you can browse; visitors see your maintenance message.
                      </p>
                    </button>
                  </div>
                </div>

                {/* Brand Handle & Release Version */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label
                      htmlFor="owner-brand-handle"
                      className="block text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]"
                    >
                      Website Brand Handle
                    </label>
                    <input
                      id="owner-brand-handle"
                      type="text"
                      value={brandHandle}
                      maxLength={BLUEPRINT_LIMITS.brandHandle.max}
                      onChange={(e) => setBrandHandle(e.target.value)}
                      placeholder="@OnlyDevotional9"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="owner-release-version"
                      className="block text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]"
                    >
                      Release Version
                    </label>
                    <input
                      id="owner-release-version"
                      type="text"
                      value={releaseVersion}
                      maxLength={BLUEPRINT_LIMITS.siteReleaseVersion.max}
                      onChange={(e) => setReleaseVersion(e.target.value)}
                      placeholder="v2.0"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
                    />
                  </div>
                </div>

                {/* Tagline */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="owner-site-tagline"
                    className="block text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]"
                  >
                    Website Subtitle / Tagline
                  </label>
                  <input
                    id="owner-site-tagline"
                    type="text"
                    value={tagline}
                    maxLength={BLUEPRINT_LIMITS.tagline.max}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="Sanātana Dharma · Sacred Bhajans & Soul-Touching Lyrics"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
                  />
                </div>

                {/* Live Announcement Ribbon */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="owner-announcement"
                      className="block text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]"
                    >
                      Live Visitor Announcement Ribbon (optional)
                    </label>
                    <span className="text-[11px] tabular-nums text-[#78716C] dark:text-[#A8A095]">
                      {announcement.length}/{BLUEPRINT_LIMITS.siteAnnouncement.max}
                    </span>
                  </div>
                  <textarea
                    id="owner-announcement"
                    rows={2}
                    value={announcement}
                    maxLength={BLUEPRINT_LIMITS.siteAnnouncement.max}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    placeholder="e.g., New Temple Virtual Tours & 36 Deities Encyclopedia are now live! Leave empty to hide."
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] resize-none"
                  />
                </div>

                {/* Maintenance Note (shown when Private) */}
                {visibility === 'private' && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="owner-maintenance-note"
                        className="block text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]"
                      >
                        Private Maintenance Message for Visitors
                      </label>
                      <span className="text-[11px] tabular-nums text-[#78716C] dark:text-[#A8A095]">
                        {maintenanceNote.length}/{BLUEPRINT_LIMITS.siteMaintenanceNote.max}
                      </span>
                    </div>
                    <textarea
                      id="owner-maintenance-note"
                      rows={2}
                      value={maintenanceNote}
                      maxLength={BLUEPRINT_LIMITS.siteMaintenanceNote.max}
                      onChange={(e) => setMaintenanceNote(e.target.value)}
                      placeholder="OnlyDevotional9 is being refreshed with new sacred updates..."
                      className="w-full px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] resize-none"
                    />
                  </div>
                )}

                {/* Notify active visitors checkbox */}
                <label className="flex items-start gap-2.5 text-xs text-[#44403C] dark:text-[#D6CFC5] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={notifyVisitors}
                    onChange={(e) => setNotifyVisitors(e.target.checked)}
                    className="mt-0.5 rounded border-[#D6CFC5] accent-[#B53708] cursor-pointer"
                  />
                  <span>
                    Prompt currently open visitor sessions to refresh immediately when this update is
                    published.
                  </span>
                </label>

                {/* Form Submit Row */}
                <div className="pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={saving}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Rocket className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {saving
                        ? 'Publishing Update...'
                        : visibility === 'public'
                          ? 'Update & Publish Publicly'
                          : 'Save Private Maintenance Update'}
                    </span>
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
