// -----------------------------------------------------------------------------
// Admin Settlement — Item Operations Model
// -----------------------------------------------------------------------------

import type { AdminSettlementItemAction } from './admin-settlement.enums';

export interface AdminSettlementItemOperations {
  /**
   * Operations currently available for the settlement item.
   */
  readonly availableActions: readonly AdminSettlementItemAction[];

  readonly isBusy?: boolean;

  readonly disabledReason?: string;
}