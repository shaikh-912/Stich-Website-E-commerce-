import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant p-8 text-center">
            <p className="text-[11px] uppercase tracking-[0.12em] text-on-surface-variant mb-3">
              ATELIER NOIR
            </p>
            <h1 className="font-editorial text-[28px] leading-[36px] text-primary mb-3">
              Something went wrong
            </h1>
            <p className="text-[14px] text-on-surface-variant mb-6">
              We encountered an unexpected interruption while syncing your session.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full bg-primary text-on-primary text-[13px] font-medium uppercase tracking-[0.08em] py-3.5 px-7 hover:bg-primary-container transition-colors"
            >
              Reload Boutique
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
