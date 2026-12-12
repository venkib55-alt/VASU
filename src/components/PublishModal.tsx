import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, FileText, LogOut, Upload, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import { isAdminUser, signInWithGoogle, signOutUser } from '../firebase';
import {
  BLUEPRINT_LIMITS,
  CATEGORIES,
  DEITIES,
  MOOD_GROUPS,
  MOODS,
  type Bhajan,
  type BhajanCategory,
  type BhajanFormInput,
  type Deity,
  type DevotionalMood,
} from '../types';
import { getTranslations } from '../i18n/translations';

const EN_MOOD_LABELS = getTranslations('en').moods;

interface PublishModalProps {
  open: boolean;
  user: User | null;
  editingBhajan: Bhajan | null;
  communityBhajans?: Bhajan[];
  initialDraft?: BhajanFormInput | null;
  onClose: () => void;
  onSubmit: (input: BhajanFormInput, editingId?: string) => Promise<void>;
}

const EMPTY_FORM: BhajanFormInput = {
  title: '',
  subtitle: '',
  deity: 'Krishna',
  category: 'Bhajan',
  language: 'Hindi & Sanskrit',
  mood: 'Soul-Touching',
  poet: '@OnlyDevotional9',
  openingVerse: '',
  lyricsOriginal: '',
  lyricsTransliteration: '',
  meaning: '',
  readTimeMinutes: 3,
  featured: false,
};

const INDIC_SCRIPT_REGEX = /[\u0900-\u0D7F]/;

function prettifyFilename(filename: string): string {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, BLUEPRINT_LIMITS.title.max);
}

function parseUploadedLyricsFile(
  rawText: string,
  filename: string
): Partial<BhajanFormInput> {
  const lowerName = filename.toLowerCase();

  // Structured JSON import
  if (lowerName.endsWith('.json')) {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    const patch: Partial<BhajanFormInput> = {};
    if (typeof parsed.title === 'string' && parsed.title.trim()) {
      patch.title = parsed.title.trim().slice(0, BLUEPRINT_LIMITS.title.max);
    }
    if (typeof parsed.subtitle === 'string') {
      patch.subtitle = parsed.subtitle.trim().slice(0, BLUEPRINT_LIMITS.subtitle.max);
    }
    if (typeof parsed.deity === 'string' && DEITIES.includes(parsed.deity as Deity)) {
      patch.deity = parsed.deity as Deity;
    }
    if (
      typeof parsed.category === 'string' &&
      CATEGORIES.includes(parsed.category as BhajanCategory)
    ) {
      patch.category = parsed.category as BhajanCategory;
    }
    if (
      typeof parsed.mood === 'string' &&
      MOODS.includes(parsed.mood as DevotionalMood)
    ) {
      patch.mood = parsed.mood as DevotionalMood;
    }
    if (typeof parsed.language === 'string' && parsed.language.trim()) {
      patch.language = parsed.language.trim().slice(0, BLUEPRINT_LIMITS.language.max);
    }
    if (typeof parsed.poet === 'string' && parsed.poet.trim()) {
      patch.poet = parsed.poet.trim().slice(0, BLUEPRINT_LIMITS.poet.max);
    }
    if (typeof parsed.openingVerse === 'string' && parsed.openingVerse.trim()) {
      patch.openingVerse = parsed.openingVerse
        .trim()
        .slice(0, BLUEPRINT_LIMITS.openingVerse.max);
    }
    if (typeof parsed.lyricsOriginal === 'string') {
      patch.lyricsOriginal = parsed.lyricsOriginal
        .trim()
        .slice(0, BLUEPRINT_LIMITS.lyricsOriginal.max);
    }
    if (typeof parsed.lyricsTransliteration === 'string') {
      patch.lyricsTransliteration = parsed.lyricsTransliteration
        .trim()
        .slice(0, BLUEPRINT_LIMITS.lyricsTransliteration.max);
    } else if (typeof parsed.lyrics === 'string') {
      patch.lyricsTransliteration = parsed.lyrics
        .trim()
        .slice(0, BLUEPRINT_LIMITS.lyricsTransliteration.max);
    }
    if (typeof parsed.meaning === 'string') {
      patch.meaning = parsed.meaning.trim().slice(0, BLUEPRINT_LIMITS.meaning.max);
    }
    if (typeof parsed.readTimeMinutes === 'number' && !Number.isNaN(parsed.readTimeMinutes)) {
      patch.readTimeMinutes = Math.max(
        BLUEPRINT_LIMITS.readTimeMinutes.min,
        Math.min(BLUEPRINT_LIMITS.readTimeMinutes.max, Math.round(parsed.readTimeMinutes))
      );
    }
    return patch;
  }

  // Plain text (.txt), Markdown (.md), or LRC (.lrc) lyrics parser
  const normalized = rawText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/^\[\d{1,2}:\d{2}(?:\.\d{1,3})?\]\s*/g, ''))
    .filter((line) => !/^\[(ti|ar|al|by|offset):/i.test(line.trim()));

  let extractedTitle = prettifyFilename(filename);
  const contentLines = [...normalized];

  // Check if first non-empty line is a Markdown heading (# Title)
  const firstNonEmptyIdx = contentLines.findIndex((l) => l.trim().length > 0);
  if (firstNonEmptyIdx !== -1 && /^#{1,3}\s+/.test(contentLines[firstNonEmptyIdx].trim())) {
    extractedTitle = contentLines[firstNonEmptyIdx]
      .trim()
      .replace(/^#{1,3}\s+/, '')
      .slice(0, BLUEPRINT_LIMITS.title.max);
    contentLines.splice(firstNonEmptyIdx, 1);
  }

  const cleanedText = contentLines.join('\n').trim();
  const nonEmptyLines = contentLines.map((l) => l.trim()).filter(Boolean);
  const indicLines = nonEmptyLines.filter((l) => INDIC_SCRIPT_REGEX.test(l));
  const latinLines = nonEmptyLines.filter((l) => !INDIC_SCRIPT_REGEX.test(l));

  let lyricsOriginal = '';
  let lyricsTransliteration = '';

  if (indicLines.length > 0 && latinLines.length > 0) {
    lyricsOriginal = contentLines
      .filter((l) => l.trim() === '' || INDIC_SCRIPT_REGEX.test(l))
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    lyricsTransliteration = contentLines
      .filter((l) => l.trim() === '' || !INDIC_SCRIPT_REGEX.test(l))
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  } else if (indicLines.length > 0) {
    lyricsOriginal = cleanedText;
    lyricsTransliteration = cleanedText;
  } else {
    lyricsTransliteration = cleanedText;
  }

  const openingVerse = (nonEmptyLines[0] || extractedTitle || '').slice(
    0,
    BLUEPRINT_LIMITS.openingVerse.max
  );
  const estimatedMins = Math.max(
    1,
    Math.min(30, Math.ceil(cleanedText.split(/\s+/).filter(Boolean).length / 65))
  );

  return {
    title: extractedTitle || undefined,
    openingVerse: openingVerse || undefined,
    lyricsOriginal: lyricsOriginal
      ? lyricsOriginal.slice(0, BLUEPRINT_LIMITS.lyricsOriginal.max)
      : undefined,
    lyricsTransliteration: lyricsTransliteration
      ? lyricsTransliteration.slice(0, BLUEPRINT_LIMITS.lyricsTransliteration.max)
      : undefined,
    readTimeMinutes: estimatedMins,
  };
}

export function PublishModal({
  open,
  user,
  editingBhajan,
  communityBhajans = [],
  initialDraft = null,
  onClose,
  onSubmit,
}: PublishModalProps) {
  const [form, setForm] = useState<BhajanFormInput>(EMPTY_FORM);
  const [selectedUpdateId, setSelectedUpdateId] = useState<string>('');
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isAdmin = isAdminUser(user);

  const editableBhajans = useMemo(() => {
    if (!user) return [];
    if (isAdmin) return communityBhajans;
    return communityBhajans.filter((b) => b.authorUid === user.uid);
  }, [communityBhajans, user, isAdmin]);

  const activeEditingId = editingBhajan?.id || selectedUpdateId || undefined;

  useEffect(() => {
    if (!open) return;
    setErrorMessage(null);
    setUploadStatus(null);
    if (editingBhajan) {
      setSelectedUpdateId(editingBhajan.id);
      setForm({
        title: editingBhajan.title,
        subtitle: editingBhajan.subtitle,
        deity: editingBhajan.deity,
        category: editingBhajan.category,
        language: editingBhajan.language,
        mood: editingBhajan.mood,
        poet: editingBhajan.poet,
        openingVerse: editingBhajan.openingVerse,
        lyricsOriginal: editingBhajan.lyricsOriginal,
        lyricsTransliteration: editingBhajan.lyricsTransliteration,
        meaning: editingBhajan.meaning,
        readTimeMinutes: editingBhajan.readTimeMinutes,
        featured: editingBhajan.featured,
      });
    } else if (initialDraft) {
      setSelectedUpdateId('');
      setForm(initialDraft);
    } else {
      setSelectedUpdateId('');
      setForm(EMPTY_FORM);
    }
  }, [open, editingBhajan, initialDraft]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSelectExistingToUpdate = (bhajanId: string) => {
    setSelectedUpdateId(bhajanId);
    setUploadStatus(null);
    setErrorMessage(null);
    if (!bhajanId) {
      setForm(EMPTY_FORM);
      return;
    }
    const target = editableBhajans.find((b) => b.id === bhajanId);
    if (target) {
      setForm({
        title: target.title,
        subtitle: target.subtitle,
        deity: target.deity,
        category: target.category,
        language: target.language,
        mood: target.mood,
        poet: target.poet,
        openingVerse: target.openingVerse,
        lyricsOriginal: target.lyricsOriginal,
        lyricsTransliteration: target.lyricsTransliteration,
        meaning: target.meaning,
        readTimeMinutes: target.readTimeMinutes,
        featured: target.featured,
      });
    }
  };

  const handleLyricsFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);
    setUploadStatus(null);

    if (file.size > 512 * 1024) {
      setErrorMessage('Lyrics file must be under 512 KB.');
      e.target.value = '';
      return;
    }

    try {
      const text = await file.text();
      if (!text.trim()) {
        setErrorMessage('The uploaded file appears to be empty.');
        return;
      }

      const parsed = parseUploadedLyricsFile(text, file.name);
      setForm((prev) => ({
        ...prev,
        // Keep existing title when updating an existing bhajan unless title is blank
        title: activeEditingId
          ? prev.title || parsed.title || ''
          : parsed.title || prev.title,
        subtitle: parsed.subtitle !== undefined ? parsed.subtitle : prev.subtitle,
        deity: parsed.deity || prev.deity,
        category: parsed.category || prev.category,
        mood: parsed.mood || prev.mood,
        language: parsed.language || prev.language,
        poet: parsed.poet || prev.poet,
        openingVerse: parsed.openingVerse || prev.openingVerse,
        lyricsOriginal:
          parsed.lyricsOriginal !== undefined
            ? parsed.lyricsOriginal
            : prev.lyricsOriginal,
        lyricsTransliteration:
          parsed.lyricsTransliteration !== undefined
            ? parsed.lyricsTransliteration
            : prev.lyricsTransliteration,
        meaning: parsed.meaning !== undefined ? parsed.meaning : prev.meaning,
        readTimeMinutes: parsed.readTimeMinutes || prev.readTimeMinutes,
      }));
      setUploadStatus(
        `Loaded lyrics from "${file.name}". Review the fields below and click ${
          activeEditingId ? 'Save Changes' : 'Publish Publicly'
        }.`
      );
    } catch {
      setErrorMessage(
        'Could not read that file. Please upload a valid .txt, .md, .lrc, or .json lyrics file.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setErrorMessage(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Sign-in could not be completed.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
  };

  const validateForm = (): string | null => {
    const title = form.title.trim();
    const language = form.language.trim();
    const poet = form.poet.trim();
    const openingVerse = form.openingVerse.trim();
    const translit = form.lyricsTransliteration.trim();

    if (title.length < BLUEPRINT_LIMITS.title.min || title.length > BLUEPRINT_LIMITS.title.max) {
      return `Title must be ${BLUEPRINT_LIMITS.title.min}–${BLUEPRINT_LIMITS.title.max} characters.`;
    }
    if (form.subtitle.trim().length > BLUEPRINT_LIMITS.subtitle.max) {
      return `Subtitle cannot exceed ${BLUEPRINT_LIMITS.subtitle.max} characters.`;
    }
    if (
      language.length < BLUEPRINT_LIMITS.language.min ||
      language.length > BLUEPRINT_LIMITS.language.max
    ) {
      return `Language must be ${BLUEPRINT_LIMITS.language.min}–${BLUEPRINT_LIMITS.language.max} characters.`;
    }
    if (poet.length < BLUEPRINT_LIMITS.poet.min || poet.length > BLUEPRINT_LIMITS.poet.max) {
      return `Poet or attribution must be ${BLUEPRINT_LIMITS.poet.min}–${BLUEPRINT_LIMITS.poet.max} characters.`;
    }
    if (
      openingVerse.length < BLUEPRINT_LIMITS.openingVerse.min ||
      openingVerse.length > BLUEPRINT_LIMITS.openingVerse.max
    ) {
      return `Opening verse must be ${BLUEPRINT_LIMITS.openingVerse.min}–${BLUEPRINT_LIMITS.openingVerse.max} characters.`;
    }
    if (form.lyricsOriginal.trim().length > BLUEPRINT_LIMITS.lyricsOriginal.max) {
      return `Original script lyrics cannot exceed ${BLUEPRINT_LIMITS.lyricsOriginal.max} characters.`;
    }
    if (
      translit.length < BLUEPRINT_LIMITS.lyricsTransliteration.min ||
      translit.length > BLUEPRINT_LIMITS.lyricsTransliteration.max
    ) {
      return `Lyrics / transliteration must be ${BLUEPRINT_LIMITS.lyricsTransliteration.min}–${BLUEPRINT_LIMITS.lyricsTransliteration.max} characters.`;
    }
    if (form.meaning.trim().length > BLUEPRINT_LIMITS.meaning.max) {
      return `Meaning cannot exceed ${BLUEPRINT_LIMITS.meaning.max} characters.`;
    }
    const mins = Number(form.readTimeMinutes);
    if (
      Number.isNaN(mins) ||
      mins < BLUEPRINT_LIMITS.readTimeMinutes.min ||
      mins > BLUEPRINT_LIMITS.readTimeMinutes.max
    ) {
      return `Chanting time must be between ${BLUEPRINT_LIMITS.readTimeMinutes.min} and ${BLUEPRINT_LIMITS.readTimeMinutes.max} minutes.`;
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const validationErr = validateForm();
    if (validationErr) {
      setErrorMessage(validationErr);
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(
        {
          ...form,
          title: form.title.trim(),
          subtitle: form.subtitle.trim(),
          language: form.language.trim(),
          poet: form.poet.trim(),
          openingVerse: form.openingVerse.trim(),
          lyricsOriginal: form.lyricsOriginal.trim(),
          lyricsTransliteration: form.lyricsTransliteration.trim(),
          meaning: form.meaning.trim(),
          readTimeMinutes: Math.max(
            BLUEPRINT_LIMITS.readTimeMinutes.min,
            Math.min(BLUEPRINT_LIMITS.readTimeMinutes.max, Math.round(form.readTimeMinutes))
          ),
          featured: isAdmin ? form.featured : false,
        },
        activeEditingId
      );
      onClose();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Could not publish right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F9F6F0] dark:bg-[#181512] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#181512]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095]">
              OnlyDevotional9 · Public Archive
            </p>
            <h2
              id="publish-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold mt-0.5"
            >
              {activeEditingId
                ? 'Update Bhajan / Lyrics'
                : 'Publish or Upload Bhajan Lyrics'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close publishing dialog"
            className="p-2 rounded-lg text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {!user ? (
            <div className="py-10 text-center max-w-md mx-auto">
              <p className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                Sign in to upload or publish lyrics
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E] dark:text-[#BDB5AA]">
                Sign in with your Google account to upload lyrics files (.txt, .md, .lrc,
                .json) or publish and update devotional bhajans on the live sanctuary.
              </p>
              {errorMessage && (
                <p className="mt-4 text-xs text-[#991B1B] dark:text-[#F87171]">
                  {errorMessage}
                </p>
              )}
              <button
                type="button"
                disabled={signingIn}
                onClick={handleGoogleSignIn}
                className="mt-7 px-6 py-3 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {signingIn ? 'Connecting with Google...' : 'Continue with Google'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Signed-in publisher bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E4DDD0] dark:border-[#2C2722] text-xs text-[#57534E] dark:text-[#BDB5AA]">
                <div>
                  <span>Publishing as </span>
                  <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                    {user.displayName || user.email}
                  </span>
                  {isAdmin && (
                    <span className="ml-2 text-[#B53708] dark:text-[#E06A3B]">
                      · Archive Curator
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>

              {/* Upload Lyrics File & Update Existing Bhajan Card */}
              <div className="rounded-2xl border border-[#B53708]/30 dark:border-[#E06A3B]/35 bg-[#B53708]/5 dark:bg-[#E06A3B]/10 p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#B53708]/15 dark:bg-[#E06A3B]/20 text-[#B53708] dark:text-[#E06A3B] flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Upload Lyrics File to Create or Update Bhajan
                      </p>
                      <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] mt-0.5">
                        Supports <code>.txt</code>, <code>.md</code>, <code>.lrc</code>, and{' '}
                        <code>.json</code> files. Automatically detects Indian script &amp; transliteration.
                      </p>
                    </div>
                  </div>

                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".txt,.md,.lrc,.json,text/plain,application/json"
                      onChange={handleLyricsFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Lyrics File</span>
                    </button>
                  </div>
                </div>

                {/* Choose New vs Update Existing Published Bhajan */}
                {!editingBhajan && editableBhajans.length > 0 && (
                  <div className="pt-3 border-t border-[#B53708]/15 dark:border-[#E06A3B]/20 flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <label
                      htmlFor="update-existing-bhajan-select"
                      className="text-xs font-medium text-[#44403C] dark:text-[#D6CFC5] whitespace-nowrap"
                    >
                      Target Bhajan:
                    </label>
                    <select
                      id="update-existing-bhajan-select"
                      value={selectedUpdateId}
                      onChange={(e) => handleSelectExistingToUpdate(e.target.value)}
                      className="flex-1 px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
                    >
                      <option value="">+ Publish as a Brand New Bhajan</option>
                      {editableBhajans.map((b) => (
                        <option key={b.id} value={b.id}>
                          Update Existing: {b.title} ({b.deity})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {uploadStatus && (
                  <div className="flex items-start gap-2 text-xs text-[#166534] dark:text-[#4ADE80] bg-white/80 dark:bg-[#141210]/80 rounded-xl px-3 py-2 border border-[#166534]/20">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{uploadStatus}</span>
                  </div>
                )}
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl text-xs text-[#991B1B] dark:text-[#FCA5A5] bg-[#FEF2F2] dark:bg-[#2C1616] border border-[#FECACA] dark:border-[#5C2424]"
                >
                  {errorMessage}
                </div>
              )}

              {/* Title & Subtitle */}
              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label
                    htmlFor="bhajan-title"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                  >
                    Title *
                  </label>
                  <input
                    id="bhajan-title"
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.title.max}
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g., Shri Radha Vallabh Bhajan or Shiv Panchakshara Stotram"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bhajan-subtitle"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                  >
                    Subtitle / Short Description
                  </label>
                  <input
                    id="bhajan-subtitle"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.subtitle.max}
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    placeholder="e.g., A serene heart-touching bhajan for evening meditation"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  />
                </div>
              </div>

              {/* Taxonomy Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="bhajan-deity"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                  >
                    Deity / Focus *
                  </label>
                  <select
                    id="bhajan-deity"
                    value={form.deity}
                    onChange={(e) => setForm({ ...form, deity: e.target.value as Deity })}
                    className="w-full px-3 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  >
                    {DEITIES.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bhajan-category"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                  >
                    Category *
                  </label>
                  <select
                    id="bhajan-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as BhajanCategory })
                    }
                    className="w-full px-3 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bhajan-mood"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                  >
                    Mood / Occasion *
                  </label>
                  <select
                    id="bhajan-mood"
                    value={form.mood}
                    onChange={(e) =>
                      setForm({ ...form, mood: e.target.value as DevotionalMood })
                    }
                    className="w-full px-3 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  >
                    {MOOD_GROUPS.map((group) => (
                      <optgroup key={group.id} label={group.label}>
                        {group.moods.map((m) => (
                          <option key={m} value={m}>
                            {EN_MOOD_LABELS[m] || m}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
              </div>

              {/* Language, Poet, Chant Time */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="bhajan-language"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                  >
                    Language *
                  </label>
                  <input
                    id="bhajan-language"
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.language.max}
                    value={form.language}
                    onChange={(e) => setForm({ ...form, language: e.target.value })}
                    placeholder="Hindi, Sanskrit, Telugu..."
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bhajan-poet"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                  >
                    Poet / Lyricist *
                  </label>
                  <input
                    id="bhajan-poet"
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.poet.max}
                    value={form.poet}
                    onChange={(e) => setForm({ ...form, poet: e.target.value })}
                    placeholder="Sant Mirabai, Traditional, @OnlyDevotional9"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bhajan-readtime"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                  >
                    Chant Time (min) *
                  </label>
                  <input
                    id="bhajan-readtime"
                    type="number"
                    required
                    min={BLUEPRINT_LIMITS.readTimeMinutes.min}
                    max={BLUEPRINT_LIMITS.readTimeMinutes.max}
                    value={form.readTimeMinutes}
                    onChange={(e) =>
                      setForm({ ...form, readTimeMinutes: Number(e.target.value) || 1 })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm tabular-nums bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  />
                </div>
              </div>

              {/* Opening Verse */}
              <div>
                <label
                  htmlFor="bhajan-opening"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                >
                  Opening Couplet / Highlight Line *
                </label>
                <input
                  id="bhajan-opening"
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.openingVerse.max}
                  value={form.openingVerse}
                  onChange={(e) => setForm({ ...form, openingVerse: e.target.value })}
                  placeholder="First memorable line shown in the public library preview"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                />
              </div>

              {/* Original Script Lyrics */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label
                    htmlFor="bhajan-original"
                    className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]"
                  >
                    Original Script Lyrics (Optional — Devanagari, Telugu, Tamil, etc.)
                  </label>
                  <span className="text-[11px] text-[#78716C] tabular-nums">
                    {form.lyricsOriginal.length}/{BLUEPRINT_LIMITS.lyricsOriginal.max}
                  </span>
                </div>
                <textarea
                  id="bhajan-original"
                  rows={5}
                  maxLength={BLUEPRINT_LIMITS.lyricsOriginal.max}
                  value={form.lyricsOriginal}
                  onChange={(e) => setForm({ ...form, lyricsOriginal: e.target.value })}
                  placeholder="Paste or upload original script stanzas here (leave blank if English/transliteration only)..."
                  className="w-full p-3.5 rounded-xl text-sm font-devanagari bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                />
              </div>

              {/* English Transliteration / Main Lyrics */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label
                    htmlFor="bhajan-translit"
                    className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]"
                  >
                    Full Lyrics / English Transliteration *
                  </label>
                  <span className="text-[11px] text-[#78716C] tabular-nums">
                    {form.lyricsTransliteration.length}/
                    {BLUEPRINT_LIMITS.lyricsTransliteration.max}
                  </span>
                </div>
                <textarea
                  id="bhajan-translit"
                  rows={7}
                  required
                  maxLength={BLUEPRINT_LIMITS.lyricsTransliteration.max}
                  value={form.lyricsTransliteration}
                  onChange={(e) =>
                    setForm({ ...form, lyricsTransliteration: e.target.value })
                  }
                  placeholder="Enter or upload full song lyrics or phonetic transliteration separated into stanzas..."
                  className="w-full p-3.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                />
              </div>

              {/* Meaning */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <label
                    htmlFor="bhajan-meaning"
                    className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]"
                  >
                    Meaning &amp; Devotional Reflection (Optional)
                  </label>
                  <span className="text-[11px] text-[#78716C] tabular-nums">
                    {form.meaning.length}/{BLUEPRINT_LIMITS.meaning.max}
                  </span>
                </div>
                <textarea
                  id="bhajan-meaning"
                  rows={3}
                  maxLength={BLUEPRINT_LIMITS.meaning.max}
                  value={form.meaning}
                  onChange={(e) => setForm({ ...form, meaning: e.target.value })}
                  placeholder="Briefly explain the spiritual essence or heartfelt message of this hymn..."
                  className="w-full p-3.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                />
              </div>

              {/* Admin-only Featured Toggle */}
              {isAdmin && (
                <label className="flex items-center gap-3 text-sm text-[#44403C] dark:text-[#D6CFC5] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="w-4 h-4 accent-[#B53708]"
                  />
                  <span>Highlight as Featured Lead Hymn on the public home page</span>
                </label>
              )}

              {/* Actions */}
              <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {submitting
                    ? 'Saving...'
                    : activeEditingId
                      ? 'Save Updated Bhajan'
                      : 'Publish Publicly'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
