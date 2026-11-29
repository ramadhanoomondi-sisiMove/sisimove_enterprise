
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Actions Menu
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present settlement operation options.
// - Coordinate settlement operation dialogs.
// - Invoke settlement mutations through useAdminSettlementOperations.
//
// Architecture:
// - Does not determine operation eligibility.
// - Does not inspect settlement status to hide operations.
// - Does not perform frontend permission checks.
// - Backend role and permission guards authorize every operation.
// - Backend aggregate rules enforce lifecycle transitions.
// - Backend errors are propagated to the operation dialogs.
// -----------------------------------------------------------------------------

import { useState } from 'react';

import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  useAdminSettlementOperations,
} from '@/features/admin/finance/settlements';

import {
  SettlementProcessDialog,
} from './SettlementProcessDialog';

import {
  SettlementCompleteDialog,
} from './SettlementCompleteDialog';

import {
  SettlementFailDialog,
} from './SettlementFailDialog';

import {
  SettlementCancelDialog,
} from './SettlementCancelDialog';

// -----------------------------------------------------------------------------
// Active Settlement Dialog
// -----------------------------------------------------------------------------

type ActiveSettlementDialog =
  | 'process'
  | 'complete'
  | 'fail'
  | 'cancel'
  | null;

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface SettlementActionsMenuProps {
  readonly settlement: AdminSettlement;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function SettlementActionsMenu({
  settlement,
  className,
}: SettlementActionsMenuProps) {
  const [activeDialog, setActiveDialog] =
    useState<ActiveSettlementDialog>(null);

  // ---------------------------------------------------------------------------
  // Settlement Operations
  // ---------------------------------------------------------------------------

  const {
    processSettlementAsync,
    completeSettlementAsync,
    failSettlementAsync,
    cancelSettlementAsync,
  } = useAdminSettlementOperations();

  // ---------------------------------------------------------------------------
  // Dialog State
  // ---------------------------------------------------------------------------

  const closeDialog = (open: boolean) => {
    if (!open) {
      setActiveDialog(null);
    }
  };

  // ---------------------------------------------------------------------------
  // Operation Handlers
  // ---------------------------------------------------------------------------

  const handleProcess = async () => {
    await processSettlementAsync({
      publicId: settlement.publicId,
      payload: {},
    });
  };

  const handleComplete = async () => {
    await completeSettlementAsync({
      publicId: settlement.publicId,
      payload: {},
    });
  };

  const handleFail = async (reason: string) => {
    await failSettlementAsync({
      publicId: settlement.publicId,
      payload: { reason },
    });
  };

  const handleCancel = async (reason: string) => {
    await cancelSettlementAsync({
      publicId: settlement.publicId,
      payload: { reason },
    });
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className={className}>

      {/* Settlement Actions Menu */}

      <details className="relative inline-block text-left">
        <summary
          className={[
            'flex min-h-9 cursor-pointer list-none items-center gap-2',
            'rounded-[var(--radius-md)] border border-[var(--border)]',
            'bg-[var(--surface)] px-3 py-2 text-sm font-medium',
            'text-[var(--foreground)] hover:bg-[var(--surface-muted)]',
            'focus-visible:outline-2 focus-visible:outline-[var(--brand)]',
          ].join(' ')}
        >
          Actions
          <span aria-hidden="true">▾</span>
        </summary>

        <div className="absolute right-0 z-20 mt-2 min-w-48 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg">

          <button
            type="button"
            onClick={() => setActiveDialog('process')}
            className="w-full rounded px-3 py-2 text-left text-sm text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
          >
            Process settlement
          </button>

          <button
            type="button"
            onClick={() => setActiveDialog('complete')}
            className="w-full rounded px-3 py-2 text-left text-sm text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
          >
            Complete settlement
          </button>

          <button
            type="button"
            onClick={() => setActiveDialog('fail')}
            className="w-full rounded px-3 py-2 text-left text-sm text-[var(--danger)] hover:bg-[var(--surface-muted)]"
          >
            Mark as failed
          </button>

          <button
            type="button"
            onClick={() => setActiveDialog('cancel')}
            className="w-full rounded px-3 py-2 text-left text-sm text-[var(--danger)] hover:bg-[var(--surface-muted)]"
          >
            Cancel settlement
          </button>

        </div>
      </details>

      {/* Process Dialog */}

      <SettlementProcessDialog
        open={activeDialog === 'process'}
        onOpenChange={closeDialog}
        settlementPublicId={settlement.publicId}
        onConfirm={handleProcess}
      />

      {/* Complete Dialog */}

      <SettlementCompleteDialog
        open={activeDialog === 'complete'}
        onOpenChange={closeDialog}
        settlementPublicId={settlement.publicId}
        onConfirm={handleComplete}
      />

      {/* Fail Dialog */}

      <SettlementFailDialog
        open={activeDialog === 'fail'}
        onOpenChange={closeDialog}
        settlementPublicId={settlement.publicId}
        onConfirm={handleFail}
      />

      {/* Cancel Dialog */}

      <SettlementCancelDialog
        open={activeDialog === 'cancel'}
        onOpenChange={closeDialog}
        settlementPublicId={settlement.publicId}
        onConfirm={handleCancel}
      />

    </div>
  );
}
