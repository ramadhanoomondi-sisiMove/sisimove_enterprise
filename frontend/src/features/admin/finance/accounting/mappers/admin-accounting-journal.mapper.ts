import type {
  AdminAccountingJournal,
} from '../models/admin-accounting-journal.model';

import type {
  AdminAccountingJournalEntry,
} from '../models/admin-accounting-journal-entry.model';

import type {
  AdminAccountingJournalLine,
} from '../models/admin-accounting-journal-line.model';

import type {
  AdminAccountingPostingReference,
} from '../models/admin-accounting-posting-reference.model';

/**
 * Maps Accounting Journal API responses into frontend models.
 *
 * The backend aggregate and AccountingJournalResponseMapper remain
 * authoritative for journal totals, balance and lifecycle capabilities.
 *
 * This mapper does not:
 * - Recalculate debit or credit totals.
 * - Recalculate journal balance.
 * - Determine whether a journal can be posted.
 * - Resolve accounts, periods or source records.
 * - Change journal lifecycle state.
 */
export class AdminAccountingJournalMapper {
  /**
   * Maps a complete journal response.
   */
  public static fromResponse(
    response: AdminAccountingJournal,
  ): AdminAccountingJournal {
    return {
      publicId: response.publicId,

      status: response.status,

      isDraft: response.isDraft,
      isPosted: response.isPosted,
      isReversed: response.isReversed,
      isMutable: response.isMutable,

      canBePosted: response.canBePosted,
      canBeReversed: response.canBeReversed,
      canPost: response.canPost,

      currency: response.currency,

      periodPublicId: response.periodPublicId,
      hasPeriod: response.hasPeriod,

      entries: response.entries.map((entry) =>
        this.mapEntry(entry),
      ),

      totalDebit: response.totalDebit,
      totalCredit: response.totalCredit,
      balanceDifference: response.balanceDifference,

      isBalanced: response.isBalanced,
      isUnbalanced: response.isUnbalanced,

      postingReference:
        response.postingReference !== undefined
          ? this.mapPostingReference(response.postingReference)
          : undefined,

      postedAt: response.postedAt,
      reversedAt: response.reversedAt,

      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };
  }

  /**
   * Maps a journal collection.
   */
  public static fromResponses(
    responses: readonly AdminAccountingJournal[],
  ): readonly AdminAccountingJournal[] {
    return responses.map((response) =>
      this.fromResponse(response),
    );
  }

  /**
   * Maps a journal entry.
   *
   * Kept private so entry mapping remains part of the canonical
   * journal response mapping path.
   */
  private static mapEntry(
    entry: AdminAccountingJournalEntry,
  ): AdminAccountingJournalEntry {
    return {
      publicId: entry.publicId,

      entryDate: entry.entryDate,

      description: entry.description,
      hasDescription: entry.hasDescription,

      lines: entry.lines.map((line) =>
        this.mapLine(line),
      ),

      lineCount: entry.lineCount,
      hasLines: entry.hasLines,

      createdAt: entry.createdAt,
      updatedAt: entry.updatedAt,
    };
  }

  /**
   * Maps a journal line.
   *
   * accountId is intentionally retained as the current backend
   * response contract exposes an internal account identity.
   */
  private static mapLine(
    line: AdminAccountingJournalLine,
  ): AdminAccountingJournalLine {
    return {
      publicId: line.publicId,

      accountId: line.accountId,

      type: line.type,
      isDebit: line.isDebit,
      isCredit: line.isCredit,

      amount: line.amount,
      isZero: line.isZero,
      isPositive: line.isPositive,

      currency: line.currency,
      isKes: line.isKes,

      description: line.description,
      hasDescription: line.hasDescription,

      createdAt: line.createdAt,
      updatedAt: line.updatedAt,
    };
  }

  /**
   * Maps the source posting reference.
   */
  private static mapPostingReference(
    reference: AdminAccountingPostingReference,
  ): AdminAccountingPostingReference {
    return {
      publicId: reference.publicId,

      sourceType: reference.sourceType,
      sourcePublicId: reference.sourcePublicId,

      createdAt: reference.createdAt,
      updatedAt: reference.updatedAt,
    };
  }
}

export default AdminAccountingJournalMapper;