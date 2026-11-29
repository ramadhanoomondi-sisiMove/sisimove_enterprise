// -----------------------------------------------------------------------------
// Admin Settlement — Settlement Mapper
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type { AdminSettlement } from '../models/admin-settlement.model';

// -----------------------------------------------------------------------------
// Mappers
// -----------------------------------------------------------------------------

import { AdminSettlementItemMapper } from './admin-settlement-item.mapper';

// -----------------------------------------------------------------------------
// Mapper
// -----------------------------------------------------------------------------

export class AdminSettlementMapper {
  // ===========================================================================
  // REST Response
  // ===========================================================================

  /**
   * Maps a Financial Settlement REST response into the admin settlement model.
   *
   * Child Item and Allocation mapping is delegated to their respective
   * mappers.
   */
  public static toModel(
    settlement: AdminSettlement,
  ): AdminSettlement {
    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: settlement.publicId,

      // -----------------------------------------------------------------------
      // Settlement
      // -----------------------------------------------------------------------

      status: settlement.status,
      currency: settlement.currency,
      totalAmount: settlement.totalAmount,

      // -----------------------------------------------------------------------
      // Allocation Summary
      // -----------------------------------------------------------------------

      allocatedAmount: settlement.allocatedAmount,
      remainingAmount: settlement.remainingAmount,

      hasItems: settlement.hasItems,
      itemCount: settlement.itemCount,

      isFullyAllocated: settlement.isFullyAllocated,
      areAllItemsAllocated: settlement.areAllItemsAllocated,
      areAllItemsSettled: settlement.areAllItemsSettled,

      // -----------------------------------------------------------------------
      // Lifecycle
      // -----------------------------------------------------------------------

      isPending: settlement.isPending,
      isProcessing: settlement.isProcessing,
      isCompleted: settlement.isCompleted,
      isFailed: settlement.isFailed,
      isCancelled: settlement.isCancelled,
      isTerminal: settlement.isTerminal,
      isSuccessful: settlement.isSuccessful,

      // -----------------------------------------------------------------------
      // Lifecycle Audit
      // -----------------------------------------------------------------------

      startedAt: settlement.startedAt,
      completedAt: settlement.completedAt,
      failedAt: settlement.failedAt,
      cancelledAt: settlement.cancelledAt,

      // -----------------------------------------------------------------------
      // Items
      // -----------------------------------------------------------------------

      items: AdminSettlementItemMapper.toModels(settlement.items),

      // -----------------------------------------------------------------------
      // Audit
      // -----------------------------------------------------------------------

      createdAt: settlement.createdAt,
      updatedAt: settlement.updatedAt,
    };
  }

  // ===========================================================================
  // Collection
  // ===========================================================================

  /**
   * Maps a collection of Settlement responses.
   */
  public static toModels(
    settlements: readonly AdminSettlement[],
  ): AdminSettlement[] {
    return settlements.map((settlement) => this.toModel(settlement));
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AdminSettlementMapper;