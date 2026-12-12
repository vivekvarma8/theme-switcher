import { CircleAlert, RefreshCw } from 'lucide-react';

export interface ErrorStateProps {
  heading?: string;
  message?: string;
  retryLabel?: string;
  onRetry?: () => void;
}

export function ErrorState({
  heading = 'Something went wrong',
  message = 'We could not load the workspace items right now. Please try again.',
  retryLabel = 'Retry loading',
  onRetry,
}: ErrorStateProps) {
  return (
    <section className="state-panel" role="alert" aria-live="assertive">
      <div
        className="state-panel__icon state-panel__icon--error"
        aria-hidden="true"
      >
        <CircleAlert size={26} strokeWidth={2} />
      </div>
      <h2 className="state-panel__title">{heading}</h2>
      <p className="state-panel__message">{message}</p>
      {onRetry && (
        <button
          type="button"
          className="btn btn-primary"
          onClick={onRetry}
        >
          <RefreshCw size={16} strokeWidth={2} aria-hidden="true" />
          <span>{retryLabel}</span>
        </button>
      )}
    </section>
  );
}
