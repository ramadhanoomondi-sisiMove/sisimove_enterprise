'use client';

export type DisbursementAction =
  | 'process'
  | 'complete'
  | 'fail'
  | 'cancel';

export interface DisbursementActionsMenuProps {
  readonly availableActions: readonly DisbursementAction[];
  readonly onAction: (action: DisbursementAction) => void;
  readonly disabled?: boolean;
}

const ACTION_LABELS: Record<DisbursementAction, string> = {
  process: 'Process disbursement',
  complete: 'Complete disbursement',
  fail: 'Mark as failed',
  cancel: 'Cancel disbursement',
};

export function DisbursementActionsMenu({
  availableActions,
  onAction,
  disabled = false,
}: DisbursementActionsMenuProps) {
  if (availableActions.length === 0) {
    return null;
  }

  return (
    <details className="relative inline-block text-left">
      <summary
        className={[
          'inline-flex cursor-pointer list-none items-center gap-2 rounded-lg',
          'border border-border bg-background px-3 py-2 text-sm font-medium',
          'text-foreground hover:bg-muted',
          disabled ? 'pointer-events-none opacity-50' : '',
        ].join(' ')}
        aria-disabled={disabled}
      >
        Actions
        <span aria-hidden="true">▾</span>
      </summary>

      <div className="absolute right-0 z-20 mt-2 min-w-52 rounded-lg border border-border bg-card p-1 shadow-lg">
        {availableActions.map((action) => (
          <button
            key={action}
            type="button"
            disabled={disabled}
            onClick={(event) => {
              onAction(action);

              const details = event.currentTarget.closest('details');
              details?.removeAttribute('open');
            }}
            className="block w-full rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
          >
            {ACTION_LABELS[action]}
          </button>
        ))}
      </div>
    </details>
  );
}