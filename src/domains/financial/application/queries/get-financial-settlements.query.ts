// -----------------------------------------------------------------------------
// Financial Settlements — Get Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving Financial Settlements.
//
// The query represents a request to retrieve a collection of Financial
// Settlements for administrative or operational use.
//
// Query behavior belongs to the application/query layer.
// Repository access and projection belong to the query handler.
//
// This query does not mutate any Financial Settlement aggregate.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

// -----------------------------------------------------------------------------
// Query Parameters
// -----------------------------------------------------------------------------

/**
 * Optional pagination, filtering and ordering parameters for retrieving
 * Financial Settlements.
 *
 * These parameters describe the requested collection view. They do not
 * determine repository implementation details.
 */
export interface GetFinancialSettlementsQueryOptions {
  /**
   * Page number requested.
   */
  readonly page?: number;

  /**
   * Maximum number of Financial Settlements to return.
   */
  readonly limit?: number;

  /**
   * Settlement lifecycle status filter.
   */
  readonly status?: string;

  /**
   * Currency filter.
   */
  readonly currency?: string;

  /**
   * Search term for supported Settlement fields.
   */
  readonly search?: string;

  /**
   * Field used to order the returned Financial Settlements.
   */
  readonly sortBy?: string;

  /**
   * Ordering direction.
   */
  readonly sortOrder?: 'asc' | 'desc';
}

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

/**
 * Query for retrieving a collection of Financial Settlements.
 *
 * The query intentionally contains only collection retrieval criteria.
 *
 * Repository access, filtering execution, pagination and projection are
 * responsibilities of the query handler and its repository dependencies.
 */
export class GetFinancialSettlementsQuery extends Query {
  public constructor(
    /**
     * Optional collection retrieval criteria.
     */
    public readonly options: GetFinancialSettlementsQueryOptions = {},
  ) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetFinancialSettlementsQuery;
