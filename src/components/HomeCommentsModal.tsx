import { useEffect, useState } from 'react';
import { MessageCircle, Send, Trash2, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import { isAdminUser, signInWithGoogle } from '../firebase';
import { BLUEPRINT_LIMITS, type HomeComment } from '../types';

interface HomeCommentsModalProps {
  open: boolean;
  user: User | null;
  comments: HomeComment[];
  onClose: () => void;
  onAddComment: (message: string) => Promise<void>;
  onDeleteComment: (commentId: string) => Promise<void>;
}

export function HomeCommentsModal({
  open,
  user,
  comments,
  onClose,
  onAddComment,
  onDeleteComment,
}: HomeCommentsModalProps) {
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAdmin = isAdminUser(user);

  useEffect(() => {
    if (!open) return;
    setError(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSignIn = async () => {
    setSigningIn(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in could not be completed.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (
      trimmed.length < BLUEPRINT_LIMITS.reflectionMessage.min ||
      trimmed.length > BLUEPRINT_LIMITS.reflectionMessage.max
    ) {
      setError(
        `Please write ${BLUEPRINT_LIMITS.reflectionMessage.min}–${BLUEPRINT_LIMITS.reflectionMessage.max} characters.`
      );
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await onAddComment(trimmed);
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not post comment right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-comments-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[85vh] flex flex-col rounded-2xl bg-[#F9F6F0] dark:bg-[#181512] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="w-5 h-5 text-[#B53708] dark:text-[#E06A3B]" />
            <div>
              <h2
                id="home-comments-title"
                className="font-serif text-2xl font-semibold leading-tight"
              >
                Devotee Comments
              </h2>
              <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                {comments.length}{' '}
                {comments.length === 1 ? 'blessing & comment' : 'blessings & comments'} on @OnlyDevotional9
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close comments"
            className="p-2 rounded-xl text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Compose Section */}
        <div className="px-6 py-4 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3]/60 dark:bg-[#1D1916]">
          {!user ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                Sign in with Google to share a devotional comment or prayer on the home page.
              </p>
              <button
                type="button"
                disabled={signingIn}
                onClick={handleSignIn}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {signingIn ? 'Signing in...' : 'Sign in to Comment'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <textarea
                rows={2}
                maxLength={BLUEPRINT_LIMITS.reflectionMessage.max}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a heartfelt Jai Shri Ram, Har Har Mahadev, or feedback..."
                className="w-full p-3 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#B53708]"
              />
              {error && (
                <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                  {error}
                </p>
              )}
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
                  {message.length}/{BLUEPRINT_LIMITS.reflectionMessage.max}
                </span>
                <button
                  type="submit"
                  disabled={submitting || message.trim().length < 2}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{submitting ? 'Posting...' : 'Post Comment'}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {comments.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-serif text-xl text-[#1C1917] dark:text-[#F4EFE6]">
                Be the first to leave a blessing
              </p>
              <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                Your devotional note will appear here for fellow visitors.
              </p>
            </div>
          ) : (
            comments.map((item) => {
              const canDelete = Boolean(
                user && (item.authorUid === user.uid || isAdmin)
              );
              const dateLabel = new Date(item.createdAtMs).toLocaleDateString(
                undefined,
                { month: 'short', day: 'numeric', year: 'numeric' }
              );
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#78716C] dark:text-[#A8A095]">
                    <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {item.authorName}
                    </span>
                    <div className="flex items-center gap-2">
                      <span>{dateLabel}</span>
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => void onDeleteComment(item.id)}
                          aria-label="Delete comment"
                          className="p-1 rounded-lg text-[#78716C] hover:text-[#991B1B] dark:hover:text-[#F87171] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#292524] dark:text-[#EAE3D8] whitespace-pre-wrap">
                    {item.message}
                  </p>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
