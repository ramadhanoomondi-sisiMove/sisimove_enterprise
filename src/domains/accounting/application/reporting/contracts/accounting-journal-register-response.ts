import type { AccountingReportJournalRow } from '../read-models/accounting-report-journal-row';

// =============================================================================
// Pagination
// =============================================================================

export interface AccountingJournalRegisterPagination {
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly totalPages: number;
  readonly hasNextPage: boolean;
  readonly hasPreviousPage: boolean;
}

// =============================================================================
// Report
// =============================================================================

export interface AccountingJournalRegisterReport {
  /**
   * Beginning of the journal entry-date reporting range, when supplied.
   */
  readonly entryDateFrom?: Date | undefined;

  /**
   * End of the journal entry-date reporting range, when supplied.
   */
  readonly entryDateTo?: Date | undefined;

  /**
   * Journals matching the requested filters and pagination.
   *
   * Each row retains its own currency.
   */
  readonly journals: readonly AccountingReportJournalRow[];

  /**
   * Pagination metadata for the complete filtered result set.
   */
  readonly pagination: AccountingJournalRegisterPagination;

  readonly generatedAt: Date;
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingJournalRegisterReport;
