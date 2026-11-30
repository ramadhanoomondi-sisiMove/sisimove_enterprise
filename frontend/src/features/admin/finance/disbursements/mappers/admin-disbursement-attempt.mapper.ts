
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Attempt Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps a backend disbursement-attempt response into the frontend attempt model.
 *
 * The backend response contract and frontend model currently have identical
 * field names and representations.
 *
 * Therefore:
 * - no duplicate response interface is introduced;
 * - no unnecessary field-by-field copying is performed;
 * - timestamps remain ISO strings as received from the JSON API.
 *
 * Keep this mapper as the single mapping boundary for attempt records.
 * -----------------------------------------------------------------------------
 */

import type { AdminDisbursementAttempt } from '../models/admin-disbursement-attempt.model';

// =============================================================================
// Mapper
// =============================================================================

export class AdminDisbursementAttemptMapper {
  // ===========================================================================
  // Single Attempt
  // ===========================================================================

  /**
   * Maps one disbursement attempt response.
   *
   * The current API and model contracts are structurally identical, so the
   * response can be returned without a redundant object reconstruction.
   */
  public static toModel(
    response: AdminDisbursementAttempt,
  ): AdminDisbursementAttempt {
    return response;
  }

  // ===========================================================================
  // Attempt Collection
  // ===========================================================================

  /**
   * Maps a collection of disbursement attempt responses.
   */
  public static toModels(
    responses: readonly AdminDisbursementAttempt[],
  ): readonly AdminDisbursementAttempt[] {
    return responses.map((response) => this.toModel(response));
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AdminDisbursementAttemptMapper;
