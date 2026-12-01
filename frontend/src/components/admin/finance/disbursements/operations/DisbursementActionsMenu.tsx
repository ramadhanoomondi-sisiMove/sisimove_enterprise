
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Actions Menu
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display available disbursement operation commands.
// - Dispatch the selected operation to the parent component.
// - Close the menu after an operation is selected.
//
// Architecture:
// - All four operation commands remain visible.
// - Does not determine operation eligibility.
// - Does not perform frontend role or permission checks.
// - Backend endpoints enforce authorization and lifecycle rules.
// - Parent component coordinates operation dialogs and mutations.
// -----------------------------------------------------------------------------

// =============================================================================
// Types
// =============================================================================

export type DisbursementAction =
  | 'process'
  | 'complete'
  | 'fail'
  | 'cancel';

export interface DisbursementActionsMenuProps {
  readonly onAction: (action: DisbursementAction) => void;
}

// =============================================================================
// Constants
// =============================================================================

const ACTION_LABELS: Record<DisbursementAction, string> = {
  process: 'Process disbursement',
  complete: 'Complete disbursement',
  fail: 'Mark as failed',
  cancel: 'Cancel disbursement',
};

const AVAILABLE_ACTIONS: readonly DisbursementAction[] = [
  'process',
  'complete',
  'fail',
  'cancel',
];

// =============================================================================
// Component
// =============================================================================

export function DisbursementActionsMenu({
  onAction,
}: DisbursementActionsMenuProps) {
  return (
    <details className="relative inline-block text-left">
      {/* Menu Trigger */}

      <summary
        className={[
          'inline-flex cursor-pointer list-none items-center gap-2 rounded-lg',
          'border border-border bg-background px-3 py-2 text-sm font-medium',
          'text-foreground transition-colors hover:bg-muted',
          'focus-visible:outline-2 focus-visible:outline-[var(--brand)]',
          'focus-visible:outline-offset-2',
          '[&::-webkit-details-marker]:hidden',
        ].join(' ')}
      >
        Actions

        <span aria-hidden="true">
          ▾
        </span>
      </summary>

      {/* Operation Commands */}

      <div className="absolute right-0 z-20 mt-2 min-w-52 rounded-lg border border-border bg-card p-1 shadow-lg">
        {AVAILABLE_ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            onClick={(event) => {
              const details = event.currentTarget.closest('details');

              details?.removeAttribute('open');

              onAction(action);
            }}
            className={[
              'block w-full rounded-md px-3 py-2 text-left text-sm',
              'text-foreground transition-colors hover:bg-muted',
              'focus-visible:outline-2 focus-visible:outline-[var(--brand)]',
              'focus-visible:outline-offset-[-2px]',
            ].join(' ')}
          >
            {ACTION_LABELS[action]}
          </button>
        ))}
      </div>
    </details>
  );
}
