import { useEffect, useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import {
  DEFAULT_LOGO_URL,
  DEFAULT_SITE_BRANDING,
  SOUND_OPTIONS,
  type LogoShape,
  type LogoSize,
  type SiteBranding,
  type SoundPreset,
} from '../types';

interface LogoEditorModalProps {
  open: boolean;
  branding: SiteBranding;
  isOwner: boolean;
  onOwnerSignIn: () => void;
  onClose: () => void;
  onSave: (nextBranding: SiteBranding) => Promise<void>;
}

function resizeImageFileToDataUrl(
  file: File,
  maxDim = 260,
  removeLightBg = true
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported or corrupted image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        if (removeLightBg) {
          const imgData = ctx.getImageData(0, 0, width, height);
          const pixels = imgData.data;
          for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];
            const origA = pixels[i + 3];
            if (origA === 0) continue;
            const inkB = Math.max(0, 212 - b);
            const inkG = Math.max(0, 224 - g);
            const strength = Math.max(inkB, inkG);
            if (strength <= 10) {
              pixels[i + 3] = 0;
            } else if (strength < 115) {
              pixels[i + 3] = Math.round((origA * (strength - 10)) / 105);
            }
          }
          ctx.putImageData(imgData, 0, 0);
        }

        let dataUrl = canvas.toDataURL('image/webp', 0.88);
        if (dataUrl.length > 130000) {
          dataUrl = canvas.toDataURL('image/png');
        }
        if (dataUrl.length > 135000) {
          reject(new Error('Image is still too large after compression. Please pick a simpler image.'));
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function LogoEditorModal({
  open,
  branding,
  isOwner,
  onOwnerSignIn,
  onClose,
  onSave,
}: LogoEditorModalProps) {
  const [draft, setDraft] = useState<SiteBranding>(branding);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setDraft(branding);
      setError(null);
    }
  }, [open, branding]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const dataUrl = await resizeImageFileToDataUrl(file);
      setDraft((prev) => ({ ...prev, logoUrl: dataUrl }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process image.');
    }
  };

  const handleResetDefault = () => {
    setDraft(DEFAULT_SITE_BRANDING);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const logoUrl = draft.logoUrl.trim();
    const brandHandle = draft.brandHandle.trim();
    const tagline = draft.tagline.trim();

    if (!logoUrl || logoUrl.length > 140000) {
      setError('Please provide a valid logo image or reset to default.');
      return;
    }
    if (brandHandle.length < 1 || brandHandle.length > 60) {
      setError('Brand handle must be 1–60 characters.');
      return;
    }
    if (tagline.length > 200) {
      setError('Tagline cannot exceed 200 characters.');
      return;
    }

    setSaving(true);
    try {
      await onSave({
        ...draft,
        logoUrl,
        brandHandle,
        tagline,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save logo settings.');
    } finally {
      setSaving(false);
    }
  };

  const previewSizeClass =
    draft.logoSize === 'sm'
      ? 'w-28 h-28'
      : draft.logoSize === 'lg'
        ? 'w-44 h-44'
        : 'w-36 h-36';

  const previewShapeClass =
    draft.logoShape === 'circle'
      ? 'rounded-full border border-[#E4DDD0] dark:border-[#2C2722] p-2 bg-transparent'
      : draft.logoShape === 'rounded'
        ? 'rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] p-2 bg-transparent'
        : 'bg-transparent';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="logo-editor-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F9F6F0] dark:bg-[#181512] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#181512]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
              {isOwner ? 'Owner Branding Studio (Global)' : 'Profile Logo Customizer'}
            </p>
            <h2 id="logo-editor-title" className="font-serif text-2xl sm:text-3xl font-semibold mt-0.5">
              Update Profile Logo &amp; Sound Default
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close logo editor"
            className="p-2 rounded-lg text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-xl text-xs text-[#991B1B] dark:text-[#FCA5A5] bg-[#FEF2F2] dark:bg-[#2C1616] border border-[#FECACA] dark:border-[#5C2424]"
            >
              {error}
            </div>
          )}

          {!isOwner && (
            <div className="p-3.5 rounded-xl text-xs bg-[#F2EDE3] dark:bg-[#1E1B18] border border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[#57534E] dark:text-[#BDB5AA]">
                Changes apply immediately to your profile logo on this browser. Sign in as the website owner to publish globally.
              </span>
              <button
                type="button"
                onClick={onOwnerSignIn}
                className="font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline whitespace-nowrap cursor-pointer"
              >
                Owner Sign-In
              </button>
            </div>
          )}

          {/* Live Preview */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3] dark:bg-[#1E1B18] p-6 flex flex-col items-center text-center">
            <div className={`${previewSizeClass} ${previewShapeClass} flex items-center justify-center overflow-hidden transition-all`}>
              <img
                src={draft.logoUrl || DEFAULT_LOGO_URL}
                alt="Website logo preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="mt-4 font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {draft.brandHandle || '@OnlyDevotional9'}
            </p>
            {draft.tagline && (
              <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A095] max-w-xs">
                {draft.tagline}
              </p>
            )}
          </div>

          {/* Upload or URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <span className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2">
                Upload New Logo Image
              </span>
              <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#B53708]/50 bg-white dark:bg-[#141210] text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:border-[#B53708] transition-colors cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>Choose PNG / JPG / WebP</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
            </div>

            <div>
              <label
                htmlFor="logo-url-input"
                className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
              >
                Or Logo Image URL
              </label>
              <input
                id="logo-url-input"
                type="text"
                value={draft.logoUrl.startsWith('data:') ? '' : draft.logoUrl}
                onChange={(e) => setDraft({ ...draft, logoUrl: e.target.value })}
                placeholder={DEFAULT_LOGO_URL}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
              />
            </div>
          </div>

          {/* Frame Shape & Size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2">
                Logo Framing
              </span>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#141210]">
                {(
                  [
                    { id: 'clean', label: 'Clean' },
                    { id: 'rounded', label: 'Curved Frame' },
                    { id: 'circle', label: 'Sacred Circle' },
                  ] as { id: LogoShape; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDraft({ ...draft, logoShape: opt.id })}
                    className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      draft.logoShape === opt.id
                        ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                        : 'text-[#57534E] dark:text-[#A8A095]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2">
                Logo Size
              </span>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#141210]">
                {(
                  [
                    { id: 'sm', label: 'Compact' },
                    { id: 'md', label: 'Balanced' },
                    { id: 'lg', label: 'Large' },
                  ] as { id: LogoSize; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDraft({ ...draft, logoSize: opt.id })}
                    className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      draft.logoSize === opt.id
                        ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                        : 'text-[#57534E] dark:text-[#A8A095]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Handle & Tagline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="brand-handle-input"
                className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
              >
                Brand Handle
              </label>
              <input
                id="brand-handle-input"
                type="text"
                maxLength={60}
                value={draft.brandHandle}
                onChange={(e) => setDraft({ ...draft, brandHandle: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
              />
            </div>

            <div>
              <label
                htmlFor="default-sound-select"
                className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
              >
                Default Welcome Sound
              </label>
              <select
                id="default-sound-select"
                value={draft.defaultSound}
                onChange={(e) =>
                  setDraft({ ...draft, defaultSound: e.target.value as SoundPreset })
                }
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
              >
                {SOUND_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="brand-tagline-input"
              className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
            >
              Emblem Caption / Tagline
            </label>
            <input
              id="brand-tagline-input"
              type="text"
              maxLength={200}
              value={draft.tagline}
              onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
            />
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetDefault}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Default Logo</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg text-sm font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-lg text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {saving
                  ? 'Saving...'
                  : isOwner
                    ? 'Save Public Logo'
                    : 'Save Profile Logo'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
