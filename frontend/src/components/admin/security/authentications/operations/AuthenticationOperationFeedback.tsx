
'use client';

import type {
  AdminAuthenticationOperationFeedback,
} from '@/features/admin/security/authentications/models/admin-authentication-operations.model';

export interface AuthenticationOperationFeedbackProps {
  readonly feedback: AdminAuthenticationOperationFeedback | null;
  readonly onDismiss?: () => void;
}

const OPERATION_LABELS: Record<
  AdminAuthenticationOperationFeedback['operation'],
  string
> = {
  lock: 'Lock authentication',
  unlock: 'Unlock authentication',
  disable: 'Disable authentication',
  changePassword: 'Change password',
};

export function AuthenticationOperationFeedback({
  feedback,
  onDismiss,
}: AuthenticationOperationFeedbackProps) {
  if (!feedback) {
    return null;
  }

  const isSuccess = feedback.state === 'success';

  return (
    <div
      role={isSuccess ? 'status' : 'alert'}
      className={
        isSuccess
          ? 'flex items-start justify-between gap-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-900'
          : 'flex items-start justify-between gap-4 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-destructive'
      }
    >
      <div className="min-w-0 space-y-1">
        <p className="text-sm font-semibold">
          {OPERATION_LABELS[feedback.operation]}
          {' '}
          {isSuccess ? 'successful' : 'failed'}
        </p>

        <p className="text-sm">
          {feedback.message}
        </p>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss operation feedback"
          className="shrink-0 rounded px-2 py-1 text-sm font-medium opacity-80 transition hover:opacity-100"
        >
          Dismiss
        </button>
      )}
    </div>
  );
}
