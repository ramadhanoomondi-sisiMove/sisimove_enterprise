
import {
  JourneyInlineAlert,
} from './JourneyInlineAlert';

export interface JourneyErrorFeedbackProps {
  readonly message: string;
  readonly title?: string;
  readonly className?: string;
  readonly onDismiss?: () => void;
  readonly onRetry?: () => void;
  readonly retryLabel?: string;
}

export function JourneyErrorFeedback({
  message,
  title = 'Something went wrong',
  className,
  onDismiss,
  onRetry,
  retryLabel = 'Try again',
}: JourneyErrorFeedbackProps) {
  return (
    <div className="space-y-3">
      <JourneyInlineAlert
        variant="error"
        title={title}
        className={className}
        onDismiss={onDismiss}
      >
        {message}
      </JourneyInlineAlert>

      {onRetry && (
        <div>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center rounded-md border border-[var(--border)] px-3 py-2 text-sm font-medium transition-colors hover:bg-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          >
            {retryLabel}
          </button>
        </div>
      )}
    </div>
  );
}
