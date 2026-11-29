
'use client';

import { useState } from 'react';

import {
  SettlementOperationConfirmation,
} from './SettlementOperationConfirmation';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Cancel Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Collect the cancellation reason.
// - Confirm the settlement cancellation request.
//
// Architecture:
// - Uses the existing cancellation request contract.
// - Cancellation does not imply reversal of previously executed
//   financial transactions or account balance mutations.
// - Backend aggregate validates the lifecycle transition.
// -----------------------------------------------------------------------------

export interface SettlementCancelDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly settlementPublicId: string;
  readonly onConfirm: (reason: string) => Promise<void>;
}

export function SettlementCancelDialog({
  open,
  onOpenChange,
  settlementPublicId,
  onConfirm,
}: SettlementCancelDialogProps) {
  const [reason, setReason] = useState('');

  const normalizedReason = reason.trim();

  const handleConfirm = async () => {
    await onConfirm(normalizedReason);
    setReason('');
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setReason('');
    }

    onOpenChange(nextOpen);
  };

  return (
    <SettlementOperationConfirmation
      open={open}
      onOpenChange={handleOpenChange}
      title="Cancel settlement"
      description="Are you sure you want to cancel this settlement?"
      confirmLabel="Cancel settlement"
      confirmVariant="danger"
      confirmDisabled={!normalizedReason}
      onConfirm={handleConfirm}
    >
      <p className="break-all font-mono text-xs text-[var(--foreground-secondary)]">
        {settlementPublicId}
      </p>

      <div>
        <label
          htmlFor="settlement-cancellation-reason"
          className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
        >
          Cancellation reason
        </label>

        <textarea
          id="settlement-cancellation-reason"
          required
          rows={4}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          placeholder="Explain why this settlement is being cancelled..."
          className={[
            'w-full resize-y rounded-[var(--radius-md)] border',
            'border-[var(--border)] bg-[var(--surface)]',
            'px-3 py-2.5 text-sm text-[var(--foreground)]',
            'outline-none focus:border-[var(--brand)]',
            'focus:ring-2 focus:ring-[var(--brand)]/15',
          ].join(' ')}
        />
      </div>
    </SettlementOperationConfirmation>
  );
}
