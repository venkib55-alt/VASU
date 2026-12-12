import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';

export type JapaSessionSource = 'sound-bar' | 'ai-studio' | 'japa-mala';

export interface JapaSessionRecord {
  id: string;
  mantraLabel: string;
  deity: string;
  beads: number;
  malas: number;
  source: JapaSessionSource;
  dateKey: string;
  completedAt: string;
  timestampMs: number;
}

export interface JapaDayActivity {
  dateKey: string;
  dayLabel: string;
  shortDate: string;
  isToday: boolean;
  active: boolean;
}

export interface JapaLedgerSnapshot {
  todayKey: string;
  todayBeads: number;
  todayMalas: number;
  lifetimeBeads: number;
  lifetimeMalas: number;
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string;
  activeDates: string[];
  completedToday: boolean;
  last7Days: JapaDayActivity[];
  sessions: JapaSessionRecord[];
  cloudSynced: boolean;
}

interface StoredJapaLedger {
  todayKey: string;
  todayBeads: number;
  todayMalas: number;
  lifetimeBeads: number;
  lifetimeMalas: number;
  bestStreak: number;
  lastActiveDate: string;
  activeDates: string[];
  sessions: JapaSessionRecord[];
}

export const LOCAL_JAPA_LEDGER_KEY = 'onlydevotional9_japa_ledger_v1';
const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MAX_ACTIVE_DATES = 366;
const MAX_LOCAL_SESSIONS = 60;

export function getTodayIsoKey(baseDate: Date = new Date()): string {
  return `${baseDate.getFullYear()}-${String(baseDate.getMonth() + 1).padStart(2, '0')}-${String(
    baseDate.getDate()
  ).padStart(2, '0')}`;
}

function shiftIsoDate(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + deltaDays);
  return getTodayIsoKey(dt);
}

function formatTimeLabel(date: Date = new Date()): string {
  try {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  }
}

function sanitizeDateList(dates: unknown): string[] {
  if (!Array.isArray(dates)) return [];
  const unique = new Set<string>();
  for (const item of dates) {
    if (typeof item === 'string' && DATE_KEY_REGEX.test(item)) {
      unique.add(item);
    }
  }
  return Array.from(unique)
    .sort()
    .slice(-MAX_ACTIVE_DATES);
}

function computeStreaksFromDates(
  activeDates: string[],
  todayKey: string,
  previousBest = 0
): { currentStreak: number; bestStreak: number; lastActiveDate: string } {
  const clean = sanitizeDateList(activeDates);
  if (clean.length === 0) {
    return {
      currentStreak: 0,
      bestStreak: Math.max(0, Math.floor(previousBest)),
      lastActiveDate: '',
    };
  }

  const dateSet = new Set(clean);
  const lastActiveDate = clean[clean.length - 1];
  const yesterdayKey = shiftIsoDate(todayKey, -1);

  // Current streak stays active if user chanted today OR yesterday (so streak doesn't vanish at midnight)
  let currentStreak = 0;
  let cursor = dateSet.has(todayKey)
    ? todayKey
    : dateSet.has(yesterdayKey)
      ? yesterdayKey
      : '';

  while (cursor && dateSet.has(cursor)) {
    currentStreak += 1;
    cursor = shiftIsoDate(cursor, -1);
  }

  // Compute longest contiguous run across stored activeDates
  let maxRun = 0;
  let run = 0;
  let prev = '';
  for (const dk of clean) {
    if (!prev || shiftIsoDate(prev, 1) === dk) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > maxRun) maxRun = run;
    prev = dk;
  }

  return {
    currentStreak,
    bestStreak: Math.max(previousBest, maxRun, currentStreak),
    lastActiveDate,
  };
}

function buildLast7Days(activeDates: string[], todayKey: string): JapaDayActivity[] {
  const activeSet = new Set(activeDates);
  const days: JapaDayActivity[] = [];
  const weekdayFmt = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthFmt = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  for (let offset = -6; offset <= 0; offset += 1) {
    const dk = shiftIsoDate(todayKey, offset);
    const [y, m, d] = dk.split('-').map(Number);
    const dt = new Date(y, (m || 1) - 1, d || 1);
    days.push({
      dateKey: dk,
      dayLabel: weekdayFmt[dt.getDay()] || '',
      shortDate: `${d} ${monthFmt[(m || 1) - 1] || ''}`,
      isToday: dk === todayKey,
      active: activeSet.has(dk),
    });
  }
  return days;
}

function sanitizeSessionId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 96);
  return cleaned || `japa-${Date.now()}`;
}

function normalizeSession(raw: unknown, fallbackDateKey: string): JapaSessionRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const beads = Math.max(1, Math.min(108000, Math.round(Number(obj.beads) || 0)));
  if (!Number.isFinite(beads) || beads < 1) return null;
  const mantraLabel = String(obj.mantraLabel || 'Sacred Mantra Japa').trim().slice(0, 140) || 'Sacred Mantra Japa';
  const deity = String(obj.deity || '').trim().slice(0, 60);
  const rawSource = String(obj.source || 'japa-mala');
  const source: JapaSessionSource =
    rawSource === 'sound-bar' || rawSource === 'ai-studio' || rawSource === 'japa-mala'
      ? rawSource
      : 'japa-mala';
  const dateKey =
    typeof obj.dateKey === 'string' && DATE_KEY_REGEX.test(obj.dateKey)
      ? obj.dateKey
      : fallbackDateKey;
  const completedAt = String(obj.completedAt || obj.completedAtLabel || formatTimeLabel()).trim().slice(0, 40);
  const malas =
    typeof obj.malas === 'number' && Number.isFinite(obj.malas)
      ? Math.max(0, Math.min(1000, Math.floor(obj.malas)))
      : Math.floor(beads / 108);
  const timestampMs =
    typeof obj.timestampMs === 'number' && Number.isFinite(obj.timestampMs)
      ? obj.timestampMs
      : Date.now();
  const id = sanitizeSessionId(String(obj.id || `japa-${timestampMs}-${beads}`));

  return {
    id,
    mantraLabel,
    deity,
    beads,
    malas,
    source,
    dateKey,
    completedAt,
    timestampMs,
  };
}

function loadLocalLedger(): StoredJapaLedger {
  const todayKey = getTodayIsoKey();
  const empty: StoredJapaLedger = {
    todayKey,
    todayBeads: 0,
    todayMalas: 0,
    lifetimeBeads: 0,
    lifetimeMalas: 0,
    bestStreak: 0,
    lastActiveDate: '',
    activeDates: [],
    sessions: [],
  };

  if (typeof window === 'undefined') return empty;
  try {
    const raw = window.localStorage.getItem(LOCAL_JAPA_LEDGER_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<StoredJapaLedger>;
    const sameDay = parsed.todayKey === todayKey;
    const todayBeads = sameDay ? Math.max(0, Math.floor(Number(parsed.todayBeads) || 0)) : 0;
    const todayMalas = sameDay ? Math.max(0, Math.floor(Number(parsed.todayMalas) || 0)) : 0;
    const lifetimeBeads = Math.max(todayBeads, Math.floor(Number(parsed.lifetimeBeads) || 0));
    const lifetimeMalas = Math.max(todayMalas, Math.floor(Number(parsed.lifetimeMalas) || 0));

    const sessions: JapaSessionRecord[] = Array.isArray(parsed.sessions)
      ? parsed.sessions
          .map((item) => normalizeSession(item, parsed.todayKey && DATE_KEY_REGEX.test(parsed.todayKey) ? parsed.todayKey : todayKey))
          .filter((item): item is JapaSessionRecord => item !== null)
          .slice(0, MAX_LOCAL_SESSIONS)
      : [];

    // Migrate legacy v1 data seamlessly into activeDates so existing users immediately get their streak
    const inferredDates = new Set<string>(sanitizeDateList(parsed.activeDates));
    if (parsed.lastActiveDate && DATE_KEY_REGEX.test(parsed.lastActiveDate)) {
      inferredDates.add(parsed.lastActiveDate);
    }
    if (sameDay && todayBeads > 0) {
      inferredDates.add(todayKey);
    } else if (!sameDay && parsed.todayKey && DATE_KEY_REGEX.test(parsed.todayKey) && (Number(parsed.todayBeads) || 0) > 0) {
      inferredDates.add(parsed.todayKey);
    }
    for (const s of sessions) {
      if (DATE_KEY_REGEX.test(s.dateKey)) inferredDates.add(s.dateKey);
    }

    const activeDates = Array.from(inferredDates).sort().slice(-MAX_ACTIVE_DATES);
    const { bestStreak, lastActiveDate } = computeStreaksFromDates(
      activeDates,
      todayKey,
      Math.max(0, Math.floor(Number(parsed.bestStreak) || 0))
    );

    return {
      todayKey,
      todayBeads,
      todayMalas,
      lifetimeBeads,
      lifetimeMalas,
      bestStreak,
      lastActiveDate,
      activeDates,
      sessions,
    };
  } catch {
    return empty;
  }
}

type JapaListener = (snap: JapaLedgerSnapshot) => void;

class JapaTrackerStore {
  private state: StoredJapaLedger = loadLocalLedger();
  private listeners = new Set<JapaListener>();
  private currentUser: User | null = null;
  private cloudSynced = false;
  private cloudSyncTimer: number | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (e) => {
        if (e.key === LOCAL_JAPA_LEDGER_KEY) {
          this.state = loadLocalLedger();
          this.notify();
        }
      });

      onAuthStateChanged(auth, (user) => {
        this.currentUser = user && user.emailVerified ? user : null;
        if (this.currentUser) {
          void this.syncFromFirestore(this.currentUser);
        } else {
          this.cloudSynced = false;
          this.notify();
        }
      });
    }
  }

  private refreshDayRollover(): void {
    const todayKey = getTodayIsoKey();
    if (this.state.todayKey !== todayKey) {
      this.state = {
        ...this.state,
        todayKey,
        todayBeads: 0,
        todayMalas: 0,
      };
      this.persistLocal();
    }
  }

  private persistLocal(): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(LOCAL_JAPA_LEDGER_KEY, JSON.stringify(this.state));
    } catch {
      // ignore quota errors
    }
  }

  public getSnapshot(): JapaLedgerSnapshot {
    this.refreshDayRollover();
    const todayKey = this.state.todayKey;
    const { currentStreak, bestStreak, lastActiveDate } = computeStreaksFromDates(
      this.state.activeDates,
      todayKey,
      this.state.bestStreak
    );

    return {
      todayKey,
      todayBeads: this.state.todayBeads,
      todayMalas: this.state.todayMalas,
      lifetimeBeads: this.state.lifetimeBeads,
      lifetimeMalas: this.state.lifetimeMalas,
      currentStreak,
      bestStreak,
      lastActiveDate,
      activeDates: this.state.activeDates,
      completedToday: this.state.activeDates.includes(todayKey),
      last7Days: buildLast7Days(this.state.activeDates, todayKey),
      sessions: this.state.sessions,
      cloudSynced: this.cloudSynced,
    };
  }

  public subscribe(listener: JapaListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    const snap = this.getSnapshot();
    for (const listener of this.listeners) {
      try {
        listener(snap);
      } catch {
        // isolate subscriber errors
      }
    }
  }

  private scheduleSummarySync(): void {
    if (!this.currentUser || typeof window === 'undefined') return;
    if (this.cloudSyncTimer !== null) {
      window.clearTimeout(this.cloudSyncTimer);
    }
    const uid = this.currentUser.uid;
    this.cloudSyncTimer = window.setTimeout(() => {
      this.cloudSyncTimer = null;
      void this.pushSummaryToFirestore(uid);
    }, 3000);
  }

  private async pushSummaryToFirestore(uid: string): Promise<void> {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    const snap = this.getSnapshot();
    const summaryPath = `users/${uid}/japaTracker/summary`;
    try {
      await setDoc(doc(db, 'users', uid, 'japaTracker', 'summary'), {
        todayKey: snap.todayKey,
        todayBeads: Math.min(1000000, Math.max(0, Math.floor(snap.todayBeads))),
        todayMalas: Math.min(10000, Math.max(0, Math.floor(snap.todayMalas))),
        lifetimeBeads: Math.min(1000000000, Math.max(0, Math.floor(snap.lifetimeBeads))),
        lifetimeMalas: Math.min(10000000, Math.max(0, Math.floor(snap.lifetimeMalas))),
        currentStreak: Math.min(36500, Math.max(0, Math.floor(snap.currentStreak))),
        bestStreak: Math.min(36500, Math.max(0, Math.floor(snap.bestStreak))),
        lastActiveDate: snap.lastActiveDate,
        activeDates: snap.activeDates.slice(-MAX_ACTIVE_DATES),
        ownerUid: uid,
        updatedAt: serverTimestamp(),
      });
      this.cloudSynced = true;
      this.notify();
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, summaryPath);
      } catch {
        // Keep local tracking responsive even if cloud sync fails transiently
      }
    }
  }

  private async pushHistoryEntryToFirestore(
    uid: string,
    entry: JapaSessionRecord
  ): Promise<void> {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    const entryPath = `users/${uid}/japaHistory/${entry.id}`;
    try {
      await setDoc(doc(db, 'users', uid, 'japaHistory', entry.id), {
        mantraLabel: entry.mantraLabel.slice(0, 140),
        deity: entry.deity.slice(0, 60),
        beads: Math.max(1, Math.min(108000, Math.floor(entry.beads))),
        malas: Math.max(0, Math.min(1000, Math.floor(entry.malas))),
        source: entry.source,
        dateKey: entry.dateKey,
        completedAtLabel: entry.completedAt.slice(0, 40),
        ownerUid: uid,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, entryPath);
      } catch {
        // Local record already saved
      }
    }
  }

  private async syncFromFirestore(user: User): Promise<void> {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    const uid = user.uid;
    const todayKey = getTodayIsoKey();
    const summaryPath = `users/${uid}/japaTracker/summary`;
    const historyPath = `users/${uid}/japaHistory`;

    try {
      const [summarySnap, historySnap] = await Promise.all([
        getDoc(doc(db, 'users', uid, 'japaTracker', 'summary')),
        getDocs(
          query(
            collection(db, 'users', uid, 'japaHistory'),
            where('ownerUid', '==', uid),
            limit(50)
          )
        ),
      ]);

      let merged = { ...this.state };
      let shouldPushBack = false;

      if (summarySnap.exists()) {
        const remote = summarySnap.data() as Record<string, unknown>;
        const remoteDates = sanitizeDateList(remote.activeDates);
        const combinedDates = sanitizeDateList([...merged.activeDates, ...remoteDates]);
        const remoteSameDay = remote.todayKey === todayKey;

        const remoteTodayBeads = remoteSameDay ? Math.max(0, Math.floor(Number(remote.todayBeads) || 0)) : 0;
        const remoteTodayMalas = remoteSameDay ? Math.max(0, Math.floor(Number(remote.todayMalas) || 0)) : 0;
        const remoteLifetimeBeads = Math.max(0, Math.floor(Number(remote.lifetimeBeads) || 0));
        const remoteLifetimeMalas = Math.max(0, Math.floor(Number(remote.lifetimeMalas) || 0));
        const remoteBestStreak = Math.max(0, Math.floor(Number(remote.bestStreak) || 0));

        const { bestStreak, lastActiveDate } = computeStreaksFromDates(
          combinedDates,
          todayKey,
          Math.max(merged.bestStreak, remoteBestStreak)
        );

        const nextTodayBeads = Math.max(merged.todayBeads, remoteTodayBeads);
        const nextTodayMalas = Math.max(merged.todayMalas, remoteTodayMalas);
        const nextLifetimeBeads = Math.max(merged.lifetimeBeads, remoteLifetimeBeads, nextTodayBeads);
        const nextLifetimeMalas = Math.max(merged.lifetimeMalas, remoteLifetimeMalas, nextTodayMalas);

        if (
          nextLifetimeBeads > remoteLifetimeBeads ||
          combinedDates.length > remoteDates.length ||
          nextTodayBeads > remoteTodayBeads
        ) {
          shouldPushBack = true;
        }

        merged = {
          ...merged,
          todayKey,
          todayBeads: nextTodayBeads,
          todayMalas: nextTodayMalas,
          lifetimeBeads: nextLifetimeBeads,
          lifetimeMalas: nextLifetimeMalas,
          bestStreak,
          lastActiveDate,
          activeDates: combinedDates,
        };
      } else if (merged.lifetimeBeads > 0 || merged.sessions.length > 0) {
        shouldPushBack = true;
      }

      const remoteSessions: JapaSessionRecord[] = [];
      historySnap.forEach((docItem) => {
        const data = docItem.data() as Record<string, unknown>;
        const createdAtTs = data.createdAt as Timestamp | undefined;
        const tsMs =
          createdAtTs && typeof createdAtTs.toMillis === 'function'
            ? createdAtTs.toMillis()
            : Date.now();
        const normalized = normalizeSession(
          {
            id: docItem.id,
            mantraLabel: data.mantraLabel,
            deity: data.deity,
            beads: data.beads,
            malas: data.malas,
            source: data.source,
            dateKey: data.dateKey,
            completedAtLabel: data.completedAtLabel,
            timestampMs: tsMs,
          },
          todayKey
        );
        if (normalized) remoteSessions.push(normalized);
      });

      if (remoteSessions.length > 0) {
        const byId = new Map<string, JapaSessionRecord>();
        for (const s of merged.sessions) byId.set(s.id, s);
        for (const s of remoteSessions) byId.set(s.id, s);
        merged.sessions = Array.from(byId.values())
          .sort((a, b) => b.timestampMs - a.timestampMs)
          .slice(0, MAX_LOCAL_SESSIONS);
      }

      this.state = merged;
      this.cloudSynced = true;
      this.persistLocal();
      this.notify();

      if (shouldPushBack) {
        void this.pushSummaryToFirestore(uid);
      }
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.GET, `${summaryPath} / ${historyPath}`);
      } catch {
        // Continue smoothly in local mode
      }
    }
  }

  /** Record a single bead tap (used by 108-bead Japa Mala Sanctuary & AI Studio Live Counter) */
  public recordBead(params: {
    mantraLabel: string;
    deity?: string;
    source: JapaSessionSource;
    reached108Mala?: boolean;
    reachedTarget?: boolean;
    sessionBeads?: number;
  }): JapaSessionRecord | null {
    this.refreshDayRollover();
    const todayKey = getTodayIsoKey();
    const activeDates = sanitizeDateList([...this.state.activeDates, todayKey]);
    const { bestStreak, lastActiveDate } = computeStreaksFromDates(
      activeDates,
      todayKey,
      this.state.bestStreak
    );

    const malaIncrement = params.reached108Mala ? 1 : 0;
    let createdEntry: JapaSessionRecord | null = null;
    let nextSessions = this.state.sessions;

    if (params.reached108Mala || params.reachedTarget) {
      const now = new Date();
      const beads = Math.max(1, Math.min(108000, Math.round(params.sessionBeads || 108)));
      createdEntry = {
        id: sanitizeSessionId(`japa-${now.getTime()}-${beads}`),
        mantraLabel: params.mantraLabel.trim().slice(0, 140) || 'Sacred Mantra Japa',
        deity: (params.deity || '').trim().slice(0, 60),
        beads,
        malas: Math.floor(beads / 108),
        source: params.source,
        dateKey: todayKey,
        completedAt: formatTimeLabel(now),
        timestampMs: now.getTime(),
      };
      nextSessions = [createdEntry, ...this.state.sessions].slice(0, MAX_LOCAL_SESSIONS);
    }

    this.state = {
      ...this.state,
      todayKey,
      todayBeads: this.state.todayBeads + 1,
      todayMalas: this.state.todayMalas + malaIncrement,
      lifetimeBeads: this.state.lifetimeBeads + 1,
      lifetimeMalas: this.state.lifetimeMalas + malaIncrement,
      bestStreak,
      lastActiveDate,
      activeDates,
      sessions: nextSessions,
    };

    this.persistLocal();
    this.notify();

    if (this.currentUser) {
      const uid = this.currentUser.uid;
      if (createdEntry) {
        void this.pushHistoryEntryToFirestore(uid, createdEntry);
        void this.pushSummaryToFirestore(uid);
      } else {
        this.scheduleSummarySync();
      }
    }

    return createdEntry;
  }

  /** Log a completed Japa round directly (e.g., 11, 21, 54, or 108 beads from SacredSoundBar or AI Studio) */
  public logCompletedSession(params: {
    mantraLabel: string;
    deity?: string;
    beads: number;
    source: JapaSessionSource;
  }): JapaSessionRecord {
    this.refreshDayRollover();
    const todayKey = getTodayIsoKey();
    const now = new Date();
    const cleanBeads = Math.max(1, Math.min(108000, Math.round(params.beads)));
    const malasEarned = Math.floor(cleanBeads / 108);

    const entry: JapaSessionRecord = {
      id: sanitizeSessionId(`japa-${now.getTime()}-${cleanBeads}`),
      mantraLabel: params.mantraLabel.trim().slice(0, 140) || 'Sacred Mantra Chant',
      deity: (params.deity || '').trim().slice(0, 60),
      beads: cleanBeads,
      malas: malasEarned,
      source: params.source,
      dateKey: todayKey,
      completedAt: formatTimeLabel(now),
      timestampMs: now.getTime(),
    };

    const activeDates = sanitizeDateList([...this.state.activeDates, todayKey]);
    const { bestStreak, lastActiveDate } = computeStreaksFromDates(
      activeDates,
      todayKey,
      this.state.bestStreak
    );

    this.state = {
      ...this.state,
      todayKey,
      todayBeads: this.state.todayBeads + cleanBeads,
      todayMalas: this.state.todayMalas + malasEarned,
      lifetimeBeads: this.state.lifetimeBeads + cleanBeads,
      lifetimeMalas: this.state.lifetimeMalas + malasEarned,
      bestStreak,
      lastActiveDate,
      activeDates,
      sessions: [entry, ...this.state.sessions].slice(0, MAX_LOCAL_SESSIONS),
    };

    this.persistLocal();
    this.notify();

    if (this.currentUser) {
      const uid = this.currentUser.uid;
      void this.pushHistoryEntryToFirestore(uid, entry);
      void this.pushSummaryToFirestore(uid);
    }

    return entry;
  }

  public deleteHistoryEntry(entryId: string): void {
    const existing = this.state.sessions.find((s) => s.id === entryId);
    if (!existing) return;

    this.state = {
      ...this.state,
      sessions: this.state.sessions.filter((s) => s.id !== entryId),
    };
    this.persistLocal();
    this.notify();

    if (this.currentUser && typeof navigator !== 'undefined' && navigator.onLine) {
      const uid = this.currentUser.uid;
      const entryPath = `users/${uid}/japaHistory/${entryId}`;
      void deleteDoc(doc(db, 'users', uid, 'japaHistory', entryId)).catch((err) => {
        try {
          handleFirestoreError(err, OperationType.DELETE, entryPath);
        } catch {
          // ignore
        }
      });
    }
  }
}

export const japaTrackerStore = new JapaTrackerStore();
