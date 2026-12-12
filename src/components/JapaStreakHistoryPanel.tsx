import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Cloud,
  Flame,
  History,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  getTodayIsoKey,
  japaTrackerStore,
  type JapaLedgerSnapshot,
  type JapaSessionSource,
} from '../utils/japaTrackerStore';

interface JapaStreakHistoryPanelProps {
  source: JapaSessionSource;
  defaultMantraLabel: string;
  defaultDeity?: string;
  variant?: 'compact' | 'studio';
}

const QUICK_LOG_COUNTS: Array<{ beads: number; label: string }> = [
  { beads: 11, label: '+11' },
  { beads: 21, label: '+21' },
  { beads: 54, label: '+54' },
  { beads: 108, label: '+108 (1 Mala)' },
];

const SOURCE_LABELS: Record<JapaSessionSource, string> = {
  'sound-bar': 'Sound Bar',
  'ai-studio': 'AI Studio',
  'japa-mala': 'Japa Mala',
};

function formatRelativeDate(dateKey: string, todayKey: string): string {
  if (dateKey === todayKey) return 'Today';
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const target = new Date(y, m - 1, d);
  const [ty, tm, td] = todayKey.split('-').map(Number);
  const today = new Date(ty, (tm || 1) - 1, td || 1);
  const diffDays = Math.round((today.getTime() - target.getTime()) / (24 * 60 * 60 * 1000));
  if (diffDays === 1) return 'Yesterday';
  try {
    return target.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  } catch {
    return dateKey;
  }
}

export function JapaStreakHistoryPanel({
  source,
  defaultMantraLabel,
  defaultDeity = '',
  variant = 'compact',
}: JapaStreakHistoryPanelProps) {
  const [snap, setSnap] = useState<JapaLedgerSnapshot>(() =>
    japaTrackerStore.getSnapshot()
  );
  const [customMantra, setCustomMantra] = useState<string>(defaultMantraLabel);
  const [isCustomEdited, setIsCustomEdited] = useState(false);
  const [historyFilter, setHistoryFilter] = useState<'all' | 'today'>('all');
  const [recentFeedback, setRecentFeedback] = useState<string | null>(null);

  useEffect(() => {
    return japaTrackerStore.subscribe((next) => setSnap(next));
  }, []);

  // Keep default mantra label synced with active sound preset or generated AI chant unless user typed custom text
  useEffect(() => {
    if (!isCustomEdited) {
      setCustomMantra(defaultMantraLabel);
    }
  }, [defaultMantraLabel, isCustomEdited]);

  const todayKey = getTodayIsoKey();

  const filteredSessions = useMemo(() => {
    if (historyFilter === 'today') {
      return snap.sessions.filter((s) => s.dateKey === todayKey);
    }
    return snap.sessions;
  }, [snap.sessions, historyFilter, todayKey]);

  const handleQuickLog = (beads: number) => {
    const label = customMantra.trim() || defaultMantraLabel || 'Sacred Mantra Chant';
    japaTrackerStore.logCompletedSession({
      mantraLabel: label,
      deity: defaultDeity,
      beads,
      source,
    });
    const malas = Math.floor(beads / 108);
    setRecentFeedback(
      malas >= 1
        ? `Logged ${beads} beads (${malas} Full Mala) of “${label}” — Daily streak updated!`
        : `Logged ${beads} chants of “${label}” — Daily streak updated!`
    );
    window.setTimeout(() => {
      setRecentFeedback((prev) =>
        prev && prev.includes(label) ? null : prev
      );
    }, 3600);
  };

  const isStudio = variant === 'studio';

  return (
    <div
      className={
        isStudio
          ? 'rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#141210] p-5 sm:p-6 space-y-5'
          : 'pt-3 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] space-y-4'
      }
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#B53708]/12 dark:bg-[#E06A3B]/15 text-[#B53708] dark:text-[#E06A3B] flex items-center justify-center shrink-0">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Daily Japa Mala Streak &amp; Completion History
            </h3>
            <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
              Synced across Sacred Sound Bar, AI Devotional Studio &amp; 108-Bead Japa Mala
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px]">
          {snap.completedToday ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#15803D]/12 text-[#15803D] dark:text-[#4ADE80] font-medium">
              <CheckCircle2 className="w-3 h-3" />
              <span>Chanted Today</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#C69338]/15 text-[#9A6B16] dark:text-[#E5B869] font-medium">
              <Sparkles className="w-3 h-3" />
              <span>Chant today to grow streak</span>
            </span>
          )}
          {snap.cloudSynced && (
            <span
              title="Synced privately to your account"
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#A8A095]"
            >
              <Cloud className="w-3 h-3 text-[#B53708] dark:text-[#E06A3B]" />
              <span>Cloud Sync</span>
            </span>
          )}
        </div>
      </div>

      {/* 4-Metric Streak Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF4E8]/80 dark:bg-[#221C16] px-3 py-2.5">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
              Daily Streak
            </span>
            <Flame className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
          </div>
          <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold tabular-nums text-[#B53708] dark:text-[#E06A3B]">
            {snap.currentStreak}{' '}
            <span className="text-xs font-sans font-medium text-[#57534E] dark:text-[#BDB5AA]">
              {snap.currentStreak === 1 ? 'day' : 'days'}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] px-3 py-2.5">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
              Best Streak
            </span>
            <Award className="w-3.5 h-3.5 text-[#C69338]" />
          </div>
          <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
            {snap.bestStreak}{' '}
            <span className="text-xs font-sans font-medium text-[#78716C] dark:text-[#A8A095]">
              {snap.bestStreak === 1 ? 'day' : 'days'}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] px-3 py-2.5">
          <span className="text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
            Today’s Japa
          </span>
          <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
            {snap.todayBeads.toLocaleString()}{' '}
            <span className="text-xs font-sans font-medium text-[#78716C] dark:text-[#A8A095]">
              beads
            </span>
          </p>
          <p className="text-[10px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
            {snap.todayMalas} full {snap.todayMalas === 1 ? 'mala' : 'malas'}
          </p>
        </div>

        <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] px-3 py-2.5">
          <span className="text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
            Lifetime Total
          </span>
          <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
            {snap.lifetimeMalas.toLocaleString()}{' '}
            <span className="text-xs font-sans font-medium text-[#78716C] dark:text-[#A8A095]">
              malas
            </span>
          </p>
          <p className="text-[10px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
            {snap.lifetimeBeads.toLocaleString()} total beads
          </p>
        </div>
      </div>

      {/* 7-Day Streak Strip + Quick Log Round */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* 7-Day Streak Activity */}
        <div className="lg:col-span-5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-3.5 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]">
              <Calendar className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              <span>Last 7 Days</span>
            </span>
            <span className="text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
              {snap.last7Days.filter((d) => d.active).length}/7 active
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {snap.last7Days.map((day) => (
              <div
                key={day.dateKey}
                title={`${day.shortDate} — ${day.active ? 'Japa completed' : 'No chants logged'}`}
                className={`flex flex-col items-center justify-center py-1.5 rounded-lg border text-center transition-colors ${
                  day.active
                    ? 'border-[#B53708]/50 bg-[#B53708]/12 dark:border-[#E06A3B]/50 dark:bg-[#E06A3B]/15'
                    : day.isToday
                      ? 'border-[#C69338] bg-[#FAF4E8]/60 dark:bg-[#221C16]'
                      : 'border-[#E4DDD0]/80 dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210]'
                }`}
              >
                <span className="text-[10px] font-medium text-[#78716C] dark:text-[#A8A095]">
                  {day.dayLabel}
                </span>
                <span
                  className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold ${
                    day.active
                      ? 'bg-[#B53708] dark:bg-[#E06A3B] text-white'
                      : 'bg-[#E4DDD0]/70 dark:bg-[#2C2722] text-[#78716C] dark:text-[#A8A095]'
                  }`}
                >
                  {day.active ? '✓' : day.shortDate.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Log Completed Japa Round */}
        <div className="lg:col-span-7 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={`japa-quick-log-input-${source}`}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]"
            >
              <Plus className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              <span>Log Completed Japa Round</span>
            </label>
            {isCustomEdited && customMantra !== defaultMantraLabel && (
              <button
                type="button"
                onClick={() => {
                  setIsCustomEdited(false);
                  setCustomMantra(defaultMantraLabel);
                }}
                className="text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
              >
                Use Active Chant
              </button>
            )}
          </div>

          <input
            id={`japa-quick-log-input-${source}`}
            type="text"
            maxLength={140}
            value={customMantra}
            onChange={(e) => {
              setIsCustomEdited(true);
              setCustomMantra(e.target.value);
            }}
            placeholder="Mantra or deity name (e.g., Om Namah Shivaya, Gayatri Mantra)"
            className="w-full px-3 py-1.5 rounded-lg text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
          />

          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_LOG_COUNTS.map((opt) => (
              <button
                key={opt.beads}
                type="button"
                onClick={() => handleQuickLog(opt.beads)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  opt.beads === 108
                    ? 'bg-[#B53708] border-[#B53708] text-white hover:bg-[#962D06]'
                    : 'bg-[#F9F6F0] dark:bg-[#141210] border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {recentFeedback && (
            <p className="text-xs font-medium text-[#15803D] dark:text-[#4ADE80] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{recentFeedback}</span>
            </p>
          )}
        </div>
      </div>

      {/* Completion History Log */}
      <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
        <div className="px-3.5 py-2.5 border-b border-[#E4DDD0]/80 dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            <History className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
            <span>Completion History Log</span>
            <span className="text-[11px] font-normal text-[#78716C] dark:text-[#A8A095] tabular-nums">
              ({filteredSessions.length})
            </span>
          </div>

          <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F2EDE3] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[11px]">
            <button
              type="button"
              onClick={() => setHistoryFilter('all')}
              className={`px-2 py-0.5 rounded-md font-medium cursor-pointer transition-colors ${
                historyFilter === 'all'
                  ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                  : 'text-[#57534E] dark:text-[#A8A095]'
              }`}
            >
              All History
            </button>
            <button
              type="button"
              onClick={() => setHistoryFilter('today')}
              className={`px-2 py-0.5 rounded-md font-medium cursor-pointer transition-colors ${
                historyFilter === 'today'
                  ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                  : 'text-[#57534E] dark:text-[#A8A095]'
              }`}
            >
              Today
            </button>
          </div>
        </div>

        {filteredSessions.length === 0 ? (
          <div className="px-4 py-5 text-center text-xs text-[#78716C] dark:text-[#A8A095]">
            No Japa completions logged {historyFilter === 'today' ? 'today' : 'yet'}. Tap any quick-log button above or complete a round in the Japa Mala counter to start your streak history.
          </div>
        ) : (
          <ul className="divide-y divide-[#E4DDD0]/70 dark:divide-[#2C2722] max-h-56 overflow-y-auto">
            {filteredSessions.slice(0, 20).map((entry) => (
              <li
                key={entry.id}
                className="px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-[#FAF7F2] dark:hover:bg-[#211D18] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                    {entry.mantraLabel}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#78716C] dark:text-[#A8A095]">
                    <span className="font-medium text-[#B53708] dark:text-[#E06A3B] tabular-nums">
                      {entry.beads} beads
                      {entry.malas > 0
                        ? ` · ${entry.malas} ${entry.malas === 1 ? 'Mala' : 'Malas'}`
                        : ''}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{SOURCE_LABELS[entry.source] || 'Japa Mala'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3 h-3" />
                      {formatRelativeDate(entry.dateKey, todayKey)}, {entry.completedAt}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => japaTrackerStore.deleteHistoryEntry(entry.id)}
                  aria-label={`Remove ${entry.mantraLabel} from history`}
                  title="Remove entry"
                  className="p-1.5 rounded-lg text-[#A8A095] hover:text-[#991B1B] dark:hover:text-[#FCA5A5] hover:bg-[#FEF2F2] dark:hover:bg-[#2A1515] transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
