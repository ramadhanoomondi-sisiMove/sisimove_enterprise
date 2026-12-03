// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Page Model
// -----------------------------------------------------------------------------
//
// Defines the frontend representation of a paginated Authentication
// directory result.
//
// This model is intentionally generic so that the page envelope has one
// authoritative implementation and can be reused without duplicating
// pagination structures.
//
// It does not establish an existing backend pagination response contract.
//
// -----------------------------------------------------------------------------

/**
 * Metadata describing a paginated result.
 */
export interface AdminAuthenticationPageInfo {
  /**
   * Current one-based page number.
   */
  readonly page: number;

  /**
   * Number of records requested per page.
   */
  readonly pageSize: number;

  /**
   * Total number of records matching the query.
   *
   * Only populate this value when the data source provides an authoritative
   * total count.
   */
  readonly totalItems: number;

  /**
   * Total number of available pages.
   */
  readonly totalPages: number;

  /**
   * Indicates whether a previous page exists.
   */
  readonly hasPreviousPage: boolean;

  /**
   * Indicates whether a subsequent page exists.
   */
  readonly hasNextPage: boolean;
}

/**
 * Generic paginated result.
 */
export interface AdminAuthenticationPage<TItem> {
  /**
   * Records belonging to the current page.
   */
  readonly items: readonly TItem[];

  /**
   * Pagination metadata.
   */
  readonly pageInfo: AdminAuthenticationPageInfo;
}