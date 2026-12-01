// -----------------------------------------------------------------------------
// Accounting — Report Pagination
// -----------------------------------------------------------------------------
//
// Shared pagination criteria for Accounting read-side reports.
//
// Pagination is applicable to reports that return potentially large
// collections of records, such as:
//
// - General Ledger;
// - Accounting Journal Register.
//
// Pagination does NOT:
//
// - retrieve records;
// - calculate report totals;
// - define persistence behavior.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Accounting Report Pagination
// =============================================================================

export interface AccountingReportPagination {
  /**
   * One-based page number.
   */
  readonly page: number;

  /**
   * Maximum number of records returned per page.
   */
  readonly pageSize: number;
}
