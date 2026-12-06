'use client';

import { Badge } from '@/components/ui';

export type RecoveryOperationFeedbackStatus =
  | 'success'
  | 'error'
  | 'info';

interface RecoveryOperationFeedbackProps {
  status: RecoveryOperationFeedbackStatus;
  title: string;
  description?: string;
  onDismiss?: () => void;
}

const STATUS_VARIANTS = {
  success: 'success',
  error: 'danger',
  info: 'default',
} as const;

export function RecoveryOperationFeedback({
  status,
  title,
  description,
  onDismiss,
}: RecoveryOperationFeedbackProps) {
  return (
    <div
      role={status === 'error' ? 'alert' : 'status'}
      className="flex items-start justify-between gap-3 rounded-lg border border-border bg-surface p-3"
    >
      <div className="min-w-0 space-y-1">
        <Badge variant={STATUS_VARIANTS[status]}>
          {status}
        </Badge>

        <p className="text-sm font-medium text-foreground">
          {title}
        </p>

        {description && (
          <p className="text-sm text-foreground-secondary">
            {description}
          </p>
        )}
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-sm text-foreground-muted hover:text-foreground"
          aria-label="Dismiss operation feedback"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}