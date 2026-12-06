
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Operation Actions
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present available recovery lifecycle actions.
// - Allow the parent to control action eligibility.
// - Prevent duplicate operations while a mutation is pending.
// - Keep lifecycle and authorization decisions outside the UI component.
//
// IMPORTANT:
// Eligibility flags must be derived from trusted application/backend state.
// The backend remains responsible for validating every operation.
//
// -----------------------------------------------------------------------------

import {
  Button,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export type RecoveryOperationAction =
  | 'complete'
  | 'cancel'
  | 'expire';

export interface RecoveryOperationActionsProps {
  canComplete: boolean;
  canCancel: boolean;
  canEvaluateExpiry: boolean;

  isSubmitting?: boolean;
  activeOperation?: RecoveryOperationAction | null;

  onComplete: () => void;
  onCancel: () => void;
  onEvaluateExpiry: () => void;

  className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Operation Actions
// -----------------------------------------------------------------------------

export function RecoveryOperationActions({
  canComplete,
  canCancel,
  canEvaluateExpiry,
  isSubmitting = false,
  activeOperation = null,
  onComplete,
  onCancel,
  onEvaluateExpiry,
  className,
}: RecoveryOperationActionsProps) {
  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div
      className={[
        'flex flex-wrap items-center gap-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label="Recovery lifecycle actions"
    >
      {canComplete && (
        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={onComplete}
          disabled={isSubmitting}
          loading={activeOperation === 'complete'}
        >
          Complete recovery
        </Button>
      )}

      {canCancel && (
        <Button
          type="button"
          variant="danger"
          size="sm"
          onClick={onCancel}
          disabled={isSubmitting}
          loading={activeOperation === 'cancel'}
        >
          Cancel recovery
        </Button>
      )}

      {canEvaluateExpiry && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onEvaluateExpiry}
          disabled={isSubmitting}
          loading={activeOperation === 'expire'}
        >
          Evaluate expiry
        </Button>
      )}
    </div>
  );
}
