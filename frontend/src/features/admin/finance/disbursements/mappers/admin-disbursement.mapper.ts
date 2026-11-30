
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps backend disbursement responses into frontend disbursement models.
 *
 * Responsibilities:
 * - preserve the backend disbursement response contract;
 * - delegate nested attempt mapping to AdminDisbursementAttemptMapper;
 * - provide mapping entry points for individual and collection responses.
 *
 * Architecture:
 * - attempt field mapping belongs to AdminDisbursementAttemptMapper;
 * - disbursement composition belongs to this mapper;
 * - API access and response transport belong to the API layer.
 *
 * No lifecycle calculations or duplicate response contracts are introduced.
 * -----------------------------------------------------------------------------
 */

import type { AdminDisbursement } from '../models/admin-disbursement.model';
import type { AdminDisbursementPage } from '../models/admin-disbursement-page.model';

import { AdminDisbursementAttemptMapper } from './admin-disbursement-attempt.mapper';

// =============================================================================
// Mapper
// =============================================================================

export class AdminDisbursementMapper {
  // ===========================================================================
  // Single Disbursement
  // ===========================================================================

  /**
   * Maps one backend disbursement response.
   *
   * The destination is an immutable snapshot and is preserved as returned.
   * Nested attempts are delegated to their dedicated mapper.
   */
  public static toModel(
    response: AdminDisbursement,
  ): AdminDisbursement {
    return {
      ...response,
      attempts: AdminDisbursementAttemptMapper.toModels(
        response.attempts,
      ),
    };
  }

  // ===========================================================================
  // Disbursement Collection
  // ===========================================================================

  /**
   * Maps the backend disbursement collection response.
   *
   * Collection metadata is preserved while each disbursement is mapped
   * through the individual mapping entry point.
   */
  public static toPage(
    response: AdminDisbursementPage,
  ): AdminDisbursementPage {
    return {
      ...response,
      items: this.toModels(response.items),
    };
  }

  /**
   * Maps a collection of backend disbursement records.
   */
  public static toModels(
    responses: readonly AdminDisbursement[],
  ): readonly AdminDisbursement[] {
    return responses.map((response) => this.toModel(response));
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AdminDisbursementMapper;
