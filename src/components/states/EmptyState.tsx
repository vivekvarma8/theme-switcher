import { Inbox, RefreshCw } from 'lucide-react';

export interface EmptyStateProps {
  heading?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  heading = 'No tasks available',
  message = 'There are no items matching your current workspace selection or search filter.',
  actionLabel = 'Reset filters',
  onAction,
}: EmptyStateProps) {
  return (
    <section className="state-panel" role="status" aria-live="polite">
      <div className="state-panel__icon" aria-hidden="true">
        <Inbox size={26} strokeWidth={2} />
      </div>
      <h2 className="state-panel__title">{heading}</h2>
      <p className="state-panel__message">{message}</p>
      {onAction && (
        <button
          type="button"
          className="btn btn-primary"
          onClick={onAction}
        >
          <RefreshCw size={16} strokeWidth={2} aria-hidden="true" />
          <span>{actionLabel}</span>
        </button>
      )}
    </section>
  );
}
