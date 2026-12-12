import { useEffect, useState } from 'react';
import { CheckCircle2, Star, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import { signInWithGoogle } from '../firebase';
import type { PublicStats, UserRating } from '../types';

interface RatingModalProps {
  open: boolean;
  isExitPrompt: boolean;
  user: User | null;
  stats: PublicStats;
  existingRating: UserRating | null;
  onClose: () => void;
  onSubmitRating: (stars: number, comment: string) => Promise<void>;
}

const STAR_LABELS: Record<number, string> = {
  1: 'Needs Improvement',
  2: 'Fair Experience',
  3: 'Good Sanctuary',
  4: 'Very Peaceful & Inspiring',
  5: 'Deeply Soul-Touching',
};

export function RatingModal({
  open,
  isExitPrompt,
  user,
  stats,
  existingRating,
  onClose,
  onSubmitRating,
}: RatingModalProps) {
  const [stars, setStars] = useState<number>(existingRating?.stars || 5);
  const [hoverStars, setHoverStars] = useState<number>(0);
  const [comment, setComment] = useState<string>(existingRating?.comment || '');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setStars(existingRating?.stars || 5);
    setComment(existingRating?.comment || '');
    setHoverStars(0);
    setSubmitted(false);
    setError(null);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, existingRating, onClose]);

  if (!open) return null;

  const averageRating =
    stats.ratingCount > 0
      ? (stats.ratingSum / stats.ratingCount).toFixed(1)
      : null;

  const activeStars = hoverStars || stars;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (!user) {
        const signedIn = await signInWithGoogle();
        if (!signedIn || !signedIn.emailVerified) {
          setError('Please complete Google sign-in to record your verified rating.');
          return;
        }
      }
      await onSubmitRating(stars, comment.trim().slice(0, 400));
      setSubmitted(true);
      window.setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not save your rating right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rating-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#F9F6F0] dark:bg-[#181512] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
              {isExitPrompt ? 'Before You Leave' : '@OnlyDevotional9 · Feedback'}
            </p>
            <h2
              id="rating-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold mt-0.5"
            >
              Rate Your Experience
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close rating prompt"
            className="p-2 rounded-xl text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="w-12 h-12 mx-auto text-[#15803D] dark:text-[#4ADE80]" />
              <p className="mt-3 font-serif text-2xl font-semibold">
                Dhanyavaad for Your Rating
              </p>
              <p className="mt-1.5 text-sm text-[#57534E] dark:text-[#BDB5AA]">
                Your {stars}-star blessing helps us keep OnlyDevotional9 serene and sacred.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#BDB5AA]">
                {isExitPrompt
                  ? 'Before closing this webpage, please share a quick rating for our bhajans, lyrics, and classical devotional sounds.'
                  : 'How peaceful and helpful was your visit to @OnlyDevotional9 today?'}
              </p>

              {averageRating && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F2EDE3] dark:bg-[#221E1A] text-xs text-[#44403C] dark:text-[#D6CFC5]">
                  <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                  <span className="font-semibold tabular-nums">{averageRating} / 5</span>
                  <span className="text-[#78716C] dark:text-[#A8A095]">
                    ({stats.ratingCount}{' '}
                    {stats.ratingCount === 1 ? 'rating' : 'ratings'})
                  </span>
                </div>
              )}

              {/* Interactive 5-Star Selector */}
              <div className="flex flex-col items-center py-3 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210]">
                <div
                  role="radiogroup"
                  aria-label="Website star rating"
                  className="flex items-center gap-2"
                >
                  {[1, 2, 3, 4, 5].map((value) => {
                    const filled = value <= activeStars;
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={stars === value}
                        aria-label={`Rate ${value} out of 5 stars`}
                        onMouseEnter={() => setHoverStars(value)}
                        onMouseLeave={() => setHoverStars(0)}
                        onClick={() => setStars(value)}
                        className="p-1.5 rounded-xl transition-transform hover:scale-110 cursor-pointer"
                      >
                        <Star
                          className={`w-8 h-8 transition-colors ${
                            filled
                              ? 'fill-[#D97706] text-[#D97706]'
                              : 'text-[#D6CFC5] dark:text-[#3A342E]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
                  {STAR_LABELS[activeStars]}
                </p>
              </div>

              {/* Optional Comment */}
              <div>
                <label
                  htmlFor="rating-feedback-note"
                  className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1.5"
                >
                  Optional Note or Suggestion
                </label>
                <textarea
                  id="rating-feedback-note"
                  rows={2}
                  maxLength={400}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us what bhajan, language, or feature you loved most..."
                  className="w-full p-3 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
                >
                  Maybe Later
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {submitting
                    ? 'Saving...'
                    : user
                      ? existingRating
                        ? 'Update Rating'
                        : 'Submit Rating'
                      : 'Sign In & Submit Rating'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
