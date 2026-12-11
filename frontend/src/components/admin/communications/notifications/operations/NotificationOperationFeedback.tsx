
'use client';

import { Button, Card } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export type NotificationOperationFeedbackStatus =
  | 'success'
  | 'error';

export interface NotificationOperationFeedbackProps {
  readonly status: NotificationOperationFeedbackStatus;
  readonly title: string;
  readonly description: string;
  readonly actionLabel?: string;
  readonly onAction?: () => void;
  readonly onDismiss?: () => void;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationOperationFeedback({
  status,
  title,
  description,
  actionLabel,
  onAction,
  onDismiss,
  className,
}: NotificationOperationFeedbackProps) {
  const isSuccess = status === 'success';

  return (
    <Card
      padding="md"
      variant="default"
      role="alert"
      aria-live={isSuccess ? 'polite' : 'assertive'}
      className={className}
    >
      <div className="flex items-start gap-3">
        <div
          aria-hidden="true"
          className={[
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
            isSuccess
              ? 'bg-[var(--success-soft)] text-[var(--success)]'
              : 'bg-[var(--danger-soft)] text-[var(--danger)]',
          ].join(' ')}
        >
          {isSuccess ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="m5 12 4 4L19 6" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            {title}
          </h3>

          <p className="text-sm leading-5 text-[var(--foreground-secondary)]">
            {description}
          </p>

          {(actionLabel && onAction) || onDismiss ? (
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {actionLabel && onAction && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={onAction}
                >
                  {actionLabel}
                </Button>
              )}

              {onDismiss && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={onDismiss}
                >
                  Dismiss
                </Button>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

export default NotificationOperationFeedback;
