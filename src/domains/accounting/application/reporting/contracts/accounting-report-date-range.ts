// -----------------------------------------------------------------------------
// Accounting — Report Date Range
// -----------------------------------------------------------------------------
//
// Shared date-range criteria for Accounting read-side reports.
//
// Reporting date basis:
//
// - AccountingJournalEntry.entryDate is the authoritative reporting date.
// - entryDateFrom is an inclusive lower bound.
// - entryDateTo is an inclusive upper bound.
//
// Journal lifecycle timestamps such as postedAt and reversedAt determine
// whether journal activity is effective at the requested reporting point.
// They do not replace entryDate filtering.
//
// This contract does NOT:
//
// - access persistence;
// - perform date filtering;
// - calculate accounting balances;
// - define timezone normalization.
//
// Timezone normalization and date-boundary interpretation belong to the
// reporting query implementation.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Accounting Report Date Range
// =============================================================================

export interface AccountingReportDateRange {
  /**
   * Inclusive lower bound for AccountingJournalEntry.entryDate.
   *
   * When omitted, no lower date boundary is applied.
   */
  readonly entryDateFrom?: Date | undefined;

  /**
   * Inclusive upper bound for AccountingJournalEntry.entryDate.
   *
   * When omitted, no upper date boundary is applied.
   */
  readonly entryDateTo?: Date | undefined;
}
