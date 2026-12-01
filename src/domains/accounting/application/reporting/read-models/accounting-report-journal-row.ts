// -----------------------------------------------------------------------------
// Accounting — Report Journal Row
// -----------------------------------------------------------------------------
//
// Read model representing an Accounting Journal in the Journal Register.
//
// Each row represents an Accounting Journal together with its reporting
// summary.
//
// This read model:
//
// - identifies the journal;
// - exposes its optional reference and description;
// - exposes its lifecycle status;
// - exposes its journal date information;
// - exposes its debit and credit totals.
//
// It does NOT:
//
// - represent an Accounting Journal aggregate;
// - enforce journal lifecycle rules;
// - access persistence;
// - calculate journal totals.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Journal Status
// =============================================================================

export type AccountingReportJournalStatus = 'DRAFT' | 'POSTED' | 'REVERSED';

// =============================================================================
// Journal Row
// =============================================================================

export interface AccountingReportJournalRow {
  /**
   * Public identity of the Accounting Journal.
   */
  readonly journalPublicId: string;

  /**
   * Journal reference or number, when available.
   *
   * The reference is optional because not every persisted journal
   * necessarily has an assigned posting reference.
   */
  readonly journalReference?: string | undefined;

  /**
   * Journal description.
   */
  readonly description: string;

  /**
   * Journal lifecycle status.
   */
  readonly status: AccountingReportJournalStatus;

  /**
   * Journal creation date.
   */
  readonly createdAt: Date;

  /**
   * Journal posting date.
   */
  readonly postedAt?: Date | undefined;

  /**
   * Journal reversal date.
   */
  readonly reversedAt?: Date | undefined;

  /**
   * Total debit amount.
   */
  readonly totalDebits: number;

  /**
   * Total credit amount.
   */
  readonly totalCredits: number;

  /**
   * Currency of the journal.
   */
  readonly currency: string;
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AccountingReportJournalRow;
