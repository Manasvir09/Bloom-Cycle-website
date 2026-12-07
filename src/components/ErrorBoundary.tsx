import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('BloomCycle ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface flex items-center justify-center p-6">
          <div className="max-w-[460px] w-full rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-4 text-center">
            <h1 className="font-headline font-semibold text-[28px] text-on-surface">
              Something went wrong
            </h1>
            <p className="font-body text-[14px] text-on-surface-variant break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mx-auto rounded-full bg-primary text-on-primary px-6 py-2 font-label text-[14px] font-bold hover:bg-primary-container transition-colors"
            >
              Reload BloomCycle
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
