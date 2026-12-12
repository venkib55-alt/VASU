import { BellOff, BellRing, Lock, UserCheck, UserPlus } from 'lucide-react';
import type { UITranslations } from '../i18n/translations';

interface FollowControlProps {
  followerCount: number;
  isFollowing: boolean;
  notificationsEnabled: boolean;
  busy: boolean;
  compact?: boolean;
  showPrivacyNote?: boolean;
  t: UITranslations;
  onToggleFollow: () => void;
  onToggleNotifications: () => void;
}

export function FollowControl({
  followerCount,
  isFollowing,
  notificationsEnabled,
  busy,
  compact = false,
  showPrivacyNote = false,
  t,
  onToggleFollow,
  onToggleNotifications,
}: FollowControlProps) {
  const formattedCount =
    followerCount === 1
      ? `1 ${t.followerSingular}`
      : `${followerCount.toLocaleString()} ${t.followersLabel}`;

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          disabled={busy}
          onClick={onToggleFollow}
          className={`inline-flex items-center gap-2 rounded-xl font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] ${
            compact ? 'px-3.5 py-2 text-xs' : 'px-5 py-2.5 text-sm'
          } ${
            isFollowing
              ? 'border border-[#1C1917] dark:border-[#F4EFE6] bg-white dark:bg-[#231F1B] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] dark:hover:border-[#E06A3B] dark:hover:text-[#E06A3B]'
              : 'bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708]'
          }`}
        >
          {isFollowing ? (
            <UserCheck className="w-4 h-4" />
          ) : (
            <UserPlus className="w-4 h-4" />
          )}
          <span>{isFollowing ? t.following : t.follow}</span>
        </button>

        {isFollowing && (
          <button
            type="button"
            disabled={busy}
            onClick={onToggleNotifications}
            aria-label={notificationsEnabled ? t.bellAll : t.bellMuted}
            title={notificationsEnabled ? t.bellAll : t.bellMuted}
            className={`inline-flex items-center gap-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
              compact ? 'px-2.5 py-2 text-xs' : 'px-3.5 py-2.5 text-xs'
            }`}
          >
            {notificationsEnabled ? (
              <BellRing className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
            ) : (
              <BellOff className="w-3.5 h-3.5" />
            )}
            <span>{notificationsEnabled ? t.bellAll : t.bellMuted}</span>
          </button>
        )}

        <span
          title="Follower identities are strictly private — only the total count is shown publicly"
          className="inline-flex items-center gap-1 text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums whitespace-nowrap"
        >
          <span>{formattedCount}</span>
          <Lock className="w-3 h-3 text-[#166534] dark:text-[#4ADE80]" />
        </span>
      </div>

      {showPrivacyNote && (
        <p className="inline-flex items-center gap-1.5 text-[11px] text-[#57534E] dark:text-[#A8A095]">
          <Lock className="w-3 h-3 text-[#166534] dark:text-[#4ADE80] shrink-0" />
          <span>Follower privacy protected — your identity is never shared publicly.</span>
        </p>
      )}
    </div>
  );
}
