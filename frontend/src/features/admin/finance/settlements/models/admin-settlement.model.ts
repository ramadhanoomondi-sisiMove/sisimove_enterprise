// -----------------------------------------------------------------------------
// Admin Settlement — Model
// -----------------------------------------------------------------------------

import type { AdminSettlementStatus } from './admin-settlement.enums';

import type { AdminSettlementItem } from './admin-settlement-item.model';

export interface AdminSettlement {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;

  // ---------------------------------------------------------------------------
  // Settlement
  // ---------------------------------------------------------------------------

  readonly status: AdminSettlementStatus;

  readonly currency: string;

  readonly totalAmount: number;

  // ---------------------------------------------------------------------------
  // Allocation Summary
  // ---------------------------------------------------------------------------

  readonly allocatedAmount: number;

  readonly remainingAmount: number;

  readonly hasItems: boolean;

  readonly itemCount: number;

  readonly isFullyAllocated: boolean;

  readonly areAllItemsAllocated: boolean;

  readonly areAllItemsSettled: boolean;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  readonly isPending: boolean;

  readonly isProcessing: boolean;

  readonly isCompleted: boolean;

  readonly isFailed: boolean;

  readonly isCancelled: boolean;

  readonly isTerminal: boolean;

  readonly isSuccessful: boolean;

  // ---------------------------------------------------------------------------
  // Lifecycle Audit
  // ---------------------------------------------------------------------------

  readonly startedAt?: string;

  readonly completedAt?: string;

  readonly failedAt?: string;

  readonly cancelledAt?: string;

  // ---------------------------------------------------------------------------
  // Settlement Items
  // ---------------------------------------------------------------------------

  readonly items: readonly AdminSettlementItem[];

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  readonly createdAt: string;

  readonly updatedAt: string;
}