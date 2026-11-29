// -----------------------------------------------------------------------------
// Admin Settlement — Allocation Model
// -----------------------------------------------------------------------------

export interface AdminSettlementAllocation {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;

  readonly settlementItemPublicId: string;

  // ---------------------------------------------------------------------------
  // Destination Account
  // ---------------------------------------------------------------------------

  /**
   * Public Financial Account identifier.
   *
   * Optional because the current backend mapper intentionally does not expose
   * the internal Financial Account entity identifier.
   */
  readonly accountPublicId?: string;

  // ---------------------------------------------------------------------------
  // Allocation
  // ---------------------------------------------------------------------------

  readonly type: string;

  /**
   * Monetary amount in the smallest monetary unit supported by the backend.
   */
  readonly amount: number;

  readonly currency: string;

  // ---------------------------------------------------------------------------
  // Financial Transaction
  // ---------------------------------------------------------------------------

  readonly transactionPublicId?: string;

  readonly hasTransaction: boolean;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  readonly createdAt: string;

  readonly updatedAt: string;
}