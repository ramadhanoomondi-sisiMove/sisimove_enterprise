
'use client';

import { useState } from 'react';

import {
  SettlementOperationConfirmation,
} from './SettlementOperationConfirmation';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Fail Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Collect the operational reason for settlement failure.
// - Submit the reason through the parent callback.
//
// Architecture:
// - Uses the existing failure request contract.
// - Does not perform lifecycle transitions locally.
// - Failure reasons must not contain credentials, tokens or secrets.
// -----------------------------------------------------------------------------

export interface SettlementFailDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly settlementPublicId: string;
  readonly onConfirm: (reason: string) => Promise<void>;
}

export function SettlementFailDialog({
  open,
  onOpenChange,
  settlementPublicId,
  onConfirm,
}: SettlementFailDialogProps) {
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
      title="Fail settlement"
      description="Record this settlement as failed."
      confirmLabel="Mark as failed"
      confirmVariant="danger"
      confirmDisabled={!normalizedReason}
      onConfirm={handleConfirm}
    >
      <p className="break-all font-mono text-xs text-[var(--foreground-secondary)]">
        {settlementPublicId}
      </p>

      <div>
        <label
          htmlFor="settlement-failure-reason"
          className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
        >
          Failure reason
        </label>

        <textarea
          id="settlement-failure-reason"
          required
          rows={4}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          placeholder="Explain why this settlement failed..."
          className={[
            'w-full resize-y rounded-[var(--radius-md)] border',
            'border-[var(--border)] bg-[var(--surface)]',
            'px-3 py-2.5 text-sm text-[var(--foreground)]',
            'outline-none focus:border-[var(--brand)]',
            'focus:ring-2 focus:ring-[var(--brand)]/15',
          ].join(' ')}
        />

        <p className="mt-1.5 text-xs text-[var(--foreground-muted)]">
          Do not include provider credentials, tokens, secrets or
          private provider payloads.
        </p>
      </div>
    </SettlementOperationConfirmation>
  );
}
