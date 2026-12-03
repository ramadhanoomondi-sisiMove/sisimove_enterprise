import {
  SessionInlineAlert,
} from '../feedback/SessionInlineAlert';

import type {
  AdminSessionOperationFeedback as AdminSessionOperationFeedbackModel,
} from '@/features/admin/security/sessions/models/admin-session-operations.model';

export interface SessionOperationFeedbackProps {
  readonly feedback:
    | AdminSessionOperationFeedbackModel
    | null;
  readonly onDismiss?: () => void;
}

export function SessionOperationFeedback({
  feedback,
  onDismiss,
}: SessionOperationFeedbackProps) {
  if (!feedback) {
    return null;
  }

  const isSuccess = feedback.state === 'success';

  const operationLabel =
    feedback.operation === 'revoke'
      ? 'Session revocation'
      : feedback.operation === 'expire'
        ? 'Session expiry'
        : 'Session operation';

  return (
    <SessionInlineAlert
      variant={isSuccess ? 'success' : 'danger'}
      title={
        isSuccess
          ? `${operationLabel} successful`
          : `${operationLabel} failed`
      }
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>{feedback.message}</p>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="shrink-0 text-sm font-medium underline underline-offset-2 hover:opacity-75"
          >
            Dismiss
          </button>
        )}
      </div>
    </SessionInlineAlert>
  );
}