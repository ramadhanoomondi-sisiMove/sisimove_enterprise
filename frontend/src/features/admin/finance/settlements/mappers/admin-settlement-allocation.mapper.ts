// -----------------------------------------------------------------------------
// Admin Settlement — Allocation Mapper
// -----------------------------------------------------------------------------

import type { AdminSettlementAllocation } from '../models/admin-settlement-allocation.model';

// -----------------------------------------------------------------------------
// Mapper
// -----------------------------------------------------------------------------

export class AdminSettlementAllocationMapper {
  // ===========================================================================
  // REST Response
  // ===========================================================================

  /**
   * Maps an allocation REST response into the admin allocation model.
   */
  public static toModel(
    allocation: AdminSettlementAllocation,
  ): AdminSettlementAllocation {
    return {
      publicId: allocation.publicId,
      settlementItemPublicId: allocation.settlementItemPublicId,

      accountPublicId: allocation.accountPublicId,

      type: allocation.type,
      amount: allocation.amount,
      currency: allocation.currency,

      transactionPublicId: allocation.transactionPublicId,
      hasTransaction: allocation.hasTransaction,

      createdAt: allocation.createdAt,
      updatedAt: allocation.updatedAt,
    };
  }

  // ===========================================================================
  // Collection
  // ===========================================================================

  /**
   * Maps a collection of allocation responses.
   */
  public static toModels(
    allocations: readonly AdminSettlementAllocation[],
  ): AdminSettlementAllocation[] {
    return allocations.map((allocation) => this.toModel(allocation));
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AdminSettlementAllocationMapper;