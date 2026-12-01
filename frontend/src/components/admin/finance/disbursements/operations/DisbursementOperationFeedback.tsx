
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Operation Feedback
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display successful and failed disbursement operation feedback.
// - Identify the operation associated with the feedback.
// - Allow users to dismiss feedback when requested.
//
// Architecture:
// - Presentation-only feedback component.
// - Operation state and message are supplied by the parent.
// - Uses sisiMove frozen global design tokens.
// -----------------------------------------------------------------------------

import type {
  DisbursementAction,
} from './DisbursementActionsMenu';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export type DisbursementOperationFeedbackState =
  | 'success'
  | 'error';

export interface DisbursementOperationFeedbackProps {
  readonly state: DisbursementOperationFeedbackState;
  readonly message: string;
  readonly operation?: DisbursementAction | 'create';
  readonly onDismiss?: () => void;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function DisbursementOperationFeedback({
  state,
  message,
  operation,
  onDismiss,
}: DisbursementOperationFeedbackProps) {
  const isSuccess = state === 'success';

  return (
    <div
      role={isSuccess ? 'status' : 'alert'}
      className={[
        'flex items-start justify-between gap-4',
        'rounded-[var(--radius-lg)]',
        'border p-4 sm:p-5',
        isSuccess
          ? [
              'border-[var(--success)]/30',
              'bg-[var(--success-soft)]',
              'text-[var(--success)]',
            ].join(' ')
          : [
              'border-[var(--danger)]/30',
              'bg-[var(--danger-soft)]',
              'text-[var(--danger)]',
            ].join(' '),
      ].join(' ')}
    >
      {/* Feedback Content */}

      <div className="min-w-0 flex-1">
        {operation ? (
          <p className="text-xs font-semibold uppercase tracking-wide">
            {operation} operation
          </p>
        ) : null}

        <p className="mt-1 text-sm leading-6">
          {message}
        </p>
      </div>

      {/* Dismiss Action */}

      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss operation feedback"
          className={[
            'shrink-0 rounded-[var(--radius-sm)]',
            'px-3 py-2',
            'text-sm font-medium',
            'transition-colors',
            'hover:bg-black/5',
            'focus-visible:outline-2',
            'focus-visible:outline-offset-2',
            'focus-visible:outline-[var(--brand)]',
          ].join(' ')}
        >
          Dismiss
        </button>
      ) : null}
    </div>
  );
}
