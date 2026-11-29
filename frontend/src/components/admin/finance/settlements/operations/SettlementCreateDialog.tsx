
'use client';

import { useState } from 'react';

import {
  SettlementOperationConfirmation,
} from './SettlementOperationConfirmation';

import type {
  CreateAdminSettlementRequest,
} from '@/features/admin/finance/settlements';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Create Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Collect the required settlement currency.
// - Submit a create request through the supplied callback.
//
// Architecture:
// - Uses the existing API request contract.
// - Does not generate internal IDs or invent settlement items.
// - The parent owns the create operation hook.
// -----------------------------------------------------------------------------

export interface SettlementCreateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onCreate: (
    payload: CreateAdminSettlementRequest,
  ) => Promise<void>;
}

export function SettlementCreateDialog({
  open,
  onOpenChange,
  onCreate,
}: SettlementCreateDialogProps) {
  const [currency, setCurrency] = useState('KES');

  const normalizedCurrency = currency.trim().toUpperCase();

  const handleCreate = async () => {
    await onCreate({
      currency: normalizedCurrency,
    });
  };

  return (
    <SettlementOperationConfirmation
      open={open}
      onOpenChange={onOpenChange}
      title="Create settlement"
      description="Create a new financial settlement."
      confirmLabel="Create settlement"
      confirmDisabled={!normalizedCurrency}
      onConfirm={handleCreate}
    >
      <div>
        <label
          htmlFor="settlement-create-currency"
          className="mb-1.5 block text-sm font-medium text-[var(--foreground)]"
        >
          Currency
        </label>

        <input
          id="settlement-create-currency"
          type="text"
          required
          maxLength={3}
          value={currency}
          onChange={(event) => setCurrency(event.target.value)}
          placeholder="KES"
          className={[
            'w-full rounded-[var(--radius-md)] border',
            'border-[var(--border)] bg-[var(--surface)]',
            'px-3 py-2.5 text-sm text-[var(--foreground)]',
            'outline-none focus:border-[var(--brand)]',
            'focus:ring-2 focus:ring-[var(--brand)]/15',
          ].join(' ')}
        />

        <p className="mt-1.5 text-xs text-[var(--foreground-muted)]">
          Enter the three-letter currency code for this settlement.
        </p>
      </div>
    </SettlementOperationConfirmation>
  );
}
