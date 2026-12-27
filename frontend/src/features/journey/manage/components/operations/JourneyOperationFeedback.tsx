
export type JourneyOperationFeedbackType =
  | 'success'
  | 'error'
  | 'info';

export interface JourneyOperationFeedbackProps {
  readonly type: JourneyOperationFeedbackType;
  readonly message: string;
  readonly title?: string;
  readonly onDismiss?: () => void;
  readonly className?: string;
}

const feedbackPresentation: Record<
  JourneyOperationFeedbackType,
  {
    role: 'status' | 'alert';
    className: string;
  }
> = {
  success: {
    role: 'status',
    className:
      'border-green-200 bg-green-50 text-green-800',
  },
  error: {
    role: 'alert',
    className:
      'border-red-200 bg-red-50 text-red-800',
  },
  info: {
    role: 'status',
    className:
      'border-blue-200 bg-blue-50 text-blue-800',
  },
};

export function JourneyOperationFeedback({
  type,
  message,
  title,
  onDismiss,
  className = '',
}: JourneyOperationFeedbackProps) {
  const presentation = feedbackPresentation[type];

  return (
    <div
      role={presentation.role}
      className={[
        'flex items-start justify-between gap-3',
        'rounded-md border p-3 text-sm',
        presentation.className,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="min-w-0">
        {title && (
          <p className="font-semibold">
            {title}
          </p>
        )}

        <p className={title ? 'mt-1' : ''}>
          {message}
        </p>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="shrink-0 rounded p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}
