export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed';

export interface SharePayload {
  title: string;
  text?: string;
  url: string;
}

/**
 * Shares devotional content using the Web Share API when available,
 * falling back cleanly to Clipboard API or temporary selection copy.
 */
export async function shareDevotionalContent(
  payload: SharePayload
): Promise<ShareResult> {
  const { title, text, url } = payload;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title,
        text: text ? `${title} — ${text}` : title,
        url,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy when Web Share is unavailable in iframe or rejected
    }
  }

  const copyText = text ? `${title}\n“${text}”\n${url}` : `${title} — ${url}`;

  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(url);
      return 'copied';
    } catch {
      // Fall through to legacy textarea copy
    }
  }

  if (typeof document !== 'undefined') {
    try {
      const ta = document.createElement('textarea');
      ta.value = copyText;
      ta.setAttribute('readonly', 'true');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok ? 'copied' : 'failed';
    } catch {
      return 'failed';
    }
  }

  return 'failed';
}

export function buildBhajanShareUrl(bhajanId: string): string {
  if (typeof window === 'undefined') return `?bhajan=${encodeURIComponent(bhajanId)}`;
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('bhajan', bhajanId);
    return url.toString();
  } catch {
    return `${window.location.origin}/?bhajan=${encodeURIComponent(bhajanId)}`;
  }
}
