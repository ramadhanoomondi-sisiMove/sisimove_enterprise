
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Actions Menu
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present settlement item operation options.
// - Coordinate the item allocation confirmation dialog.
// - Execute allocation through useAdminSettlementItemOperations.
//
// Architecture:
// - Does not determine allocation eligibility.
// - Does not inspect item status to hide operations.
// - Does not perform frontend permission checks.
// - Backend role and permission guards authorize the operation.
// - Backend aggregate rules validate allocation eligibility.
// - Backend errors are propagated to the operation dialog.
// -----------------------------------------------------------------------------

import { useState } from 'react';

import {
  useAdminSettlementItemOperations,
} from '@/features/admin/finance/settlements';

import {
  SettlementItemAllocateDialog,
} from './SettlementItemAllocateDialog';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface SettlementItemActionsMenuProps {
  readonly settlementPublicId: string;
  readonly itemPublicId: string;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function SettlementItemActionsMenu({
  settlementPublicId,
  itemPublicId,
  className,
}: SettlementItemActionsMenuProps) {
  const [isAllocateDialogOpen, setIsAllocateDialogOpen] =
    useState(false);

  // ---------------------------------------------------------------------------
  // Settlement Item Operations
  // ---------------------------------------------------------------------------

  const {
    allocateSettlementItemAsync,
  } = useAdminSettlementItemOperations();

  // ---------------------------------------------------------------------------
  // Allocation Handler
  // ---------------------------------------------------------------------------

  const handleAllocate = async () => {
    await allocateSettlementItemAsync({
      settlementPublicId,
      itemPublicId,
      payload: {},
    });
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className={className}>

      {/* Item Actions Menu */}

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

        <div className="absolute right-0 z-20 mt-2 min-w-40 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg">
          <button
            type="button"
            onClick={() => setIsAllocateDialogOpen(true)}
            className="w-full rounded px-3 py-2 text-left text-sm text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
          >
            Allocate item
          </button>
        </div>
      </details>

      {/* Allocation Confirmation Dialog */}

      <SettlementItemAllocateDialog
        open={isAllocateDialogOpen}
        onOpenChange={setIsAllocateDialogOpen}
        settlementPublicId={settlementPublicId}
        itemPublicId={itemPublicId}
        onConfirm={handleAllocate}
      />

    </div>
  );
}
