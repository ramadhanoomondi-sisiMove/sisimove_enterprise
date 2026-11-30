
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Model
 * -----------------------------------------------------------------------------
 *
 * Represents the REST response for a financial disbursement.
 *
 * The disbursement owns an immutable destination snapshot:
 * - destination.type
 * - destination.value
 *
 * This snapshot is distinct from a separately configured or saved
 * FinancialDisbursementDestination.
 *
 * Attempt details are represented by AdminDisbursementAttempt and are not
 * duplicated in this model.
 * -----------------------------------------------------------------------------
 */

import type {
  AdminDisbursementDestinationType,
  AdminDisbursementStatus,
} from './admin-disbursement.enums';

import type { AdminDisbursementAttempt } from './admin-disbursement-attempt.model';

// =============================================================================
// Destination Snapshot
// =============================================================================

/**
 * Immutable destination details supplied when the disbursement was requested.
 *
 * This is not a saved destination entity.
 */
export interface AdminDisbursementDestination {
  readonly type: AdminDisbursementDestinationType;

  readonly value: string;
}

// =============================================================================
// Disbursement
// =============================================================================

export interface AdminDisbursement {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;

  // ---------------------------------------------------------------------------
  // Source Financial Account
  // ---------------------------------------------------------------------------

  readonly sourceAccountPublicId: string;

  // ---------------------------------------------------------------------------
  // Originating Withdrawal
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the originating financial account withdrawal.
   *
   * Absent when the disbursement was created independently of that workflow.
   */
  readonly withdrawalPublicId?: string;

  // ---------------------------------------------------------------------------
  // Destination Snapshot
  // ---------------------------------------------------------------------------

  readonly destination: AdminDisbursementDestination;

  // ---------------------------------------------------------------------------
  // Amount
  // ---------------------------------------------------------------------------

  readonly amount: number;

  readonly currency: string;

  // ---------------------------------------------------------------------------
  // Business Reference
  // ---------------------------------------------------------------------------

  readonly referenceType?: string;

  readonly referencePublicId?: string;

  // ---------------------------------------------------------------------------
  // Financial Transaction
  // ---------------------------------------------------------------------------

  readonly transactionPublicId?: string;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  readonly status: AdminDisbursementStatus;

  // ---------------------------------------------------------------------------
  // Execution Attempts
  // ---------------------------------------------------------------------------

  readonly attempts: readonly AdminDisbursementAttempt[];

  // ---------------------------------------------------------------------------
  // Lifecycle Timestamps
  // ---------------------------------------------------------------------------

  readonly requestedAt: string;

  readonly completedAt?: string;

  readonly failedAt?: string;

  readonly cancelledAt?: string;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  readonly createdAt: string;

  readonly updatedAt: string;
}
