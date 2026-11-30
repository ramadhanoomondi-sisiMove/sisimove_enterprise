import type { DisbursementAction } from './DisbursementActionsMenu';

export type DisbursementOperationFeedbackState =
  | 'success'
  | 'error';

export interface DisbursementOperationFeedbackProps {
  readonly state: DisbursementOperationFeedbackState;
  readonly message: string;
  readonly operation?: DisbursementAction | 'create';
  readonly onDismiss?: () => void;
}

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
        'flex items-start justify-between gap-4 rounded-lg border p-4',
        isSuccess
          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
          : 'border-destructive/30 bg-destructive/10 text-destructive',
      ].join(' ')}
    >
      <div>
        {operation ? (
          <p className="text-xs font-semibold uppercase tracking-wide">
            {operation} operation
          </p>
        ) : null}

        <p className="mt-1 text-sm">{message}</p>
      </div>

      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss operation feedback"
          className="shrink-0 rounded-md px-2 py-1 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
        >
          Dismiss
        </button>
      ) : null}
    </div>
  );
}