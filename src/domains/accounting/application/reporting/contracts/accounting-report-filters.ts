// -----------------------------------------------------------------------------
// Accounting — Report Filters
// -----------------------------------------------------------------------------
//
// Shared optional filters for Accounting read-side reports.
//
// Currency integrity:
//
// - Currency filtering is optional.
// - When currency is omitted, results must remain separated by currency.
// - Monetary values from different currencies must never be combined.
//
// Period integrity:
//
// - periodPublicId identifies an assigned Accounting Period.
// - Period membership is an additional journal-membership filter.
// - It does not replace entry-date filtering.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Currency Filter
// =============================================================================

export interface AccountingReportCurrencyFilter {
  readonly currency?: string | undefined;
}

export interface AccountingReportPeriodFilter {
  readonly periodPublicId?: string | undefined;
}

// =============================================================================
// Combined Report Filters
// =============================================================================

export interface AccountingReportFilters
  extends AccountingReportCurrencyFilter, AccountingReportPeriodFilter {}
