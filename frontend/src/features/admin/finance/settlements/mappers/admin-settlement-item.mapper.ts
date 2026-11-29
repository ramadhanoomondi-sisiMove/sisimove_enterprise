// -----------------------------------------------------------------------------
// Admin Settlement — Item Mapper
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Models
// -----------------------------------------------------------------------------

import type { AdminSettlementItem } from '../models/admin-settlement-item.model';

// -----------------------------------------------------------------------------
// Mappers
// -----------------------------------------------------------------------------

import { AdminSettlementAllocationMapper } from './admin-settlement-allocation.mapper';

// -----------------------------------------------------------------------------
// Mapper
// -----------------------------------------------------------------------------

export class AdminSettlementItemMapper {
  // ===========================================================================
  // REST Response
  // ===========================================================================

  /**
   * Maps a Settlement Item REST response into the admin item model.
   *
   * Allocation mapping is delegated to the allocation mapper.
   */
  public static toModel(
    item: AdminSettlementItem,
  ): AdminSettlementItem {
    return {
      publicId: item.publicId,
      settlementPublicId: item.settlementPublicId,

      referenceType: item.referenceType,
      referencePublicId: item.referencePublicId,

      amount: item.amount,
      currency: item.currency,
      allocatedAmount: item.allocatedAmount,
      remainingAmount: item.remainingAmount,

      hasAllocations: item.hasAllocations,
      allocationCount: item.allocationCount,

      status: item.status,

      isPending: item.isPending,
      isAllocated: item.isAllocated,
      isSettled: item.isSettled,
      isCancelled: item.isCancelled,
      isTerminal: item.isTerminal,

      allocations: AdminSettlementAllocationMapper.toModels(
        item.allocations,
      ),

      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    };
  }

  // ===========================================================================
  // Collection
  // ===========================================================================

  /**
   * Maps a collection of Settlement Item responses.
   */
  public static toModels(
    items: readonly AdminSettlementItem[],
  ): AdminSettlementItem[] {
    return items.map((item) => this.toModel(item));
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AdminSettlementItemMapper;