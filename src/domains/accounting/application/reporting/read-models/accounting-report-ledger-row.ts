/**
 * -----------------------------------------------------------------------------
 * Accounting — Report Ledger Row
 * -----------------------------------------------------------------------------
 *
 * Read model representing an individual General Ledger transaction.
 *
 * Each row represents an Accounting Journal Line together with the
 * relevant journal and journal-entry information.
 *
 * This read model:
 *
 * - identifies the transaction;
 * - identifies its Accounting Journal;
 * - identifies its Accounting Journal Entry;
 * - exposes the entry date;
 * - exposes debit and credit amounts;
 * - identifies the transaction currency;
 * - carries the resulting running debit or credit balance.
 *
 * It does NOT:
 *
 * - represent an Accounting Journal aggregate;
 * - represent an Accounting Journal Line entity;
 * - access persistence;
 * - calculate running balances.
 *
 * -----------------------------------------------------------------------------
 */

export interface AccountingReportLedgerRow {
  /**
   * Public identity of the Accounting Journal.
   */
  readonly journalPublicId: string;

  /**
   * Journal reference or number.
   */
  readonly journalReference: string;

  /**
   * Public identity of the Accounting Journal Entry.
   */
  readonly journalEntryPublicId: string;

  /**
   * Public identity of the Accounting Journal Line.
   */
  readonly journalLinePublicId: string;

  /**
   * Accounting entry date.
   *
   * This is the authoritative reporting date.
   */
  readonly entryDate: Date;

  /**
   * Journal description or narration.
   */
  readonly description: string;

  /**
   * Debit amount for this ledger transaction.
   */
  readonly debitAmount: number;

  /**
   * Credit amount for this ledger transaction.
   */
  readonly creditAmount: number;

  /**
   * Currency of this ledger transaction.
   */
  readonly currency: string;

  /**
   * Running debit balance after this transaction.
   */
  readonly runningDebitBalance: number;

  /**
   * Running credit balance after this transaction.
   */
  readonly runningCreditBalance: number;
}
