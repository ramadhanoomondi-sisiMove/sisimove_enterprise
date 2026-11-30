
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Filters Model
 * -----------------------------------------------------------------------------
 *
 * Describes the filter state used by the disbursement directory.
 *
 * These are frontend filter criteria. They must not be treated as a supported
 * backend query contract until a collection endpoint implements them.
 * -----------------------------------------------------------------------------
 */

import type {
  AdminDisbursementDestinationType,
  AdminDisbursementStatus,
} from './admin-disbursement.enums';

export interface AdminDisbursementFilters {
  /**
   * Free-text search across fields supported by the directory implementation.
   */
  readonly search?: string;

  readonly statuses?: readonly AdminDisbursementStatus[];

  readonly destinationTypes?: readonly AdminDisbursementDestinationType[];

  /**
   * Inclusive lower date boundary, represented as an ISO date string.
   */
  readonly requestedFrom?: string;

  /**
   * Inclusive upper date boundary, represented as an ISO date string.
   */
  readonly requestedTo?: string;
}
