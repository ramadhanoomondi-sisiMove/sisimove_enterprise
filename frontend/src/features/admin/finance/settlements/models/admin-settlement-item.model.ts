// -----------------------------------------------------------------------------
// Admin Settlement — Item Model
// -----------------------------------------------------------------------------

import type { AdminSettlementItemStatus } from './admin-settlement.enums';

import type { AdminSettlementAllocation } from './admin-settlement-allocation.model';

export interface AdminSettlementItem {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;

  readonly settlementPublicId: string;

  // ---------------------------------------------------------------------------
  // Business Reference
  // ---------------------------------------------------------------------------

  readonly referenceType: string;

  readonly referencePublicId: string;

  // ---------------------------------------------------------------------------
  // Amount
  // ---------------------------------------------------------------------------

  readonly amount: number;

  readonly currency: string;

  readonly allocatedAmount: number;

  readonly remainingAmount: number;

  readonly hasAllocations: boolean;

  readonly allocationCount: number;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  readonly status: AdminSettlementItemStatus;

  readonly isPending: boolean;

  readonly isAllocated: boolean;

  readonly isSettled: boolean;

  readonly isCancelled: boolean;

  readonly isTerminal: boolean;

  // ---------------------------------------------------------------------------
  // Allocations
  // ---------------------------------------------------------------------------

  readonly allocations: readonly AdminSettlementAllocation[];

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  readonly createdAt: string;

  readonly updatedAt: string;
}