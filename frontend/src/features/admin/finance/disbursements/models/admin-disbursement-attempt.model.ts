
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Attempt Model
 * -----------------------------------------------------------------------------
 *
 * Represents one execution attempt belonging to a financial disbursement.
 *
 * An attempt is an execution record, not an independently managed
 * disbursement lifecycle.
 *
 * The fields mirror FinancialDisbursementAttemptResponse from the backend.
 * -----------------------------------------------------------------------------
 */

import type { AdminDisbursementAttemptStatus } from './admin-disbursement.enums';

export interface AdminDisbursementAttempt {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  readonly publicId: string;

  // ---------------------------------------------------------------------------
  // Provider
  // ---------------------------------------------------------------------------

  readonly provider: string;

  readonly providerReference?: string;

  // ---------------------------------------------------------------------------
  // Amount
  // ---------------------------------------------------------------------------

  readonly amount: number;

  readonly currency: string;

  // ---------------------------------------------------------------------------
  // Lifecycle
  // ---------------------------------------------------------------------------

  readonly status: AdminDisbursementAttemptStatus;

  // ---------------------------------------------------------------------------
  // Failure
  // ---------------------------------------------------------------------------

  readonly failureCode?: string;

  readonly failureMessage?: string;

  // ---------------------------------------------------------------------------
  // Lifecycle Timestamps
  // ---------------------------------------------------------------------------

  readonly startedAt?: string;

  readonly completedAt?: string;

  readonly failedAt?: string;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  readonly createdAt: string;

  readonly updatedAt: string;
}
