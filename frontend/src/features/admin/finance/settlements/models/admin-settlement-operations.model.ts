// -----------------------------------------------------------------------------
// Admin Settlement — Operations Model
// -----------------------------------------------------------------------------

import type { AdminSettlementAction } from './admin-settlement.enums';

export interface AdminSettlementOperations {
  /**
   * Operations currently available for the settlement.
   *
   * Availability should come from authoritative backend/domain rules,
   * or be derived from explicitly documented application policy.
   */
  readonly availableActions: readonly AdminSettlementAction[];

  /**
   * Whether an operation is currently being submitted.
   */
  readonly isBusy?: boolean;

  /**
   * Optional explanation when operations are unavailable.
   */
  readonly disabledReason?: string;
}