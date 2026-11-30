/**
 * -----------------------------------------------------------------------------
 * Financial Disbursements — Get Query
 * -----------------------------------------------------------------------------
 *
 * Application query for retrieving Financial Disbursement aggregates.
 *
 * The query carries the criteria required to identify, filter, sort and
 * paginate the Financial Disbursements to retrieve.
 *
 * Query behavior belongs to the application/query layer.
 * Repository access and aggregate rehydration belong to the query handler.
 *
 * The query does NOT:
 *
 * - access persistence directly;
 * - expose persistence models;
 * - resolve internal entity identifiers;
 * - rehydrate aggregates directly;
 * - mutate Financial Disbursement aggregates;
 * - execute provider operations;
 * - modify Financial Account balances;
 * - create or post Financial Transactions.
 *
 * -----------------------------------------------------------------------------
 */

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

// -----------------------------------------------------------------------------
// Repository Criteria
// -----------------------------------------------------------------------------

import type { FinancialDisbursementCollectionCriteria } from '../../domain/repositories/financial-disbursement.repository';

// =============================================================================
// Query
// =============================================================================

/**
 * Query for retrieving a filtered and paginated collection of Financial
 * Disbursement aggregates.
 *
 * Collection scope:
 *
 * - Includes disbursements across all source Financial Accounts by default.
 * - Supports optional status filtering.
 * - Supports optional source Financial Account filtering.
 * - Supports optional business reference filtering.
 * - Supports an optional requested-date range.
 * - Supports explicit sorting.
 * - Supports pagination.
 *
 * The query handler delegates collection retrieval to the
 * FinancialDisbursementRepository.
 */
export class GetFinancialDisbursementsQuery extends Query {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    public readonly criteria: FinancialDisbursementCollectionCriteria,
  ) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetFinancialDisbursementsQuery;
