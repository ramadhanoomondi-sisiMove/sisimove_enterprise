// -----------------------------------------------------------------------------
// Admin Settlement — Enums
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Settlement Lifecycle
// -----------------------------------------------------------------------------

export const ADMIN_SETTLEMENT_STATUSES = {
  PENDING: 'PENDING',
  PROCESSING: 'PROCESSING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED',
} as const;

export type AdminSettlementStatus =
  (typeof ADMIN_SETTLEMENT_STATUSES)[keyof typeof ADMIN_SETTLEMENT_STATUSES];

// -----------------------------------------------------------------------------
// Settlement Item Lifecycle
// -----------------------------------------------------------------------------

export const ADMIN_SETTLEMENT_ITEM_STATUSES = {
  PENDING: 'PENDING',
  ALLOCATED: 'ALLOCATED',
  SETTLED: 'SETTLED',
  CANCELLED: 'CANCELLED',
} as const;

export type AdminSettlementItemStatus =
  (typeof ADMIN_SETTLEMENT_ITEM_STATUSES)[keyof typeof ADMIN_SETTLEMENT_ITEM_STATUSES];

// -----------------------------------------------------------------------------
// Settlement Operations
// -----------------------------------------------------------------------------

export const ADMIN_SETTLEMENT_ACTIONS = {
  PROCESS: 'process',
  COMPLETE: 'complete',
  FAIL: 'fail',
  CANCEL: 'cancel',
} as const;

export type AdminSettlementAction =
  (typeof ADMIN_SETTLEMENT_ACTIONS)[keyof typeof ADMIN_SETTLEMENT_ACTIONS];

// -----------------------------------------------------------------------------
// Settlement Item Operations
// -----------------------------------------------------------------------------

export const ADMIN_SETTLEMENT_ITEM_ACTIONS = {
  ALLOCATE: 'allocate',
} as const;

export type AdminSettlementItemAction =
  (typeof ADMIN_SETTLEMENT_ITEM_ACTIONS)[keyof typeof ADMIN_SETTLEMENT_ITEM_ACTIONS];

// -----------------------------------------------------------------------------
// Sorting
// -----------------------------------------------------------------------------

export type AdminSettlementSortField =
  | 'createdAt'
  | 'updatedAt'
  | 'status'
  | 'totalAmount';

export type AdminSettlementSortOrder = 'asc' | 'desc';