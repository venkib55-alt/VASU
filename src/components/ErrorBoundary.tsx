import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let friendlyMessage =
      'An unexpected issue interrupted the page. Please refresh to continue.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string') {
        if (parsed.error.includes('Quota exceeded')) {
          friendlyMessage =
            'Daily database quota has been reached. Please try again tomorrow.';
        } else if (parsed.error.includes('permission') || parsed.error.includes('PERMISSION_DENIED')) {
          friendlyMessage =
            'Access was denied for that action. Please sign in with a verified account and try again.';
        }
      }
    } catch {
      if (error.message) {
        friendlyMessage = error.message;
      }
    }
    return { hasError: true, errorMessage: friendlyMessage };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-8">
            <p className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B] mb-3">
              OnlyDevotional9
            </p>
            <h1 className="text-3xl font-serif font-semibold mb-4">
              Something went wrong
            </h1>
            <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#BDB5AA] mb-6">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
            >
              Reload Sanctuary
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
