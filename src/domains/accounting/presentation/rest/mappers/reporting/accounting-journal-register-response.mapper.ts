/**
 * -----------------------------------------------------------------------------
 * Accounting Journal Register — Response Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps the Accounting Journal Register application response into its REST
 * response representation.
 *
 * Responsibilities:
 * - preserve reporting date boundaries;
 * - preserve journal register rows and their individual currencies;
 * - preserve pagination metadata;
 * - return defensive copies of mutable dates and collections.
 *
 * Journal filtering, ordering and pagination calculations remain in the
 * application query and projection layers.
 *
 * No accounting calculations or currency conversions occur here.
 * -----------------------------------------------------------------------------
 */

import type {
  AccountingJournalRegisterReport,
  AccountingJournalRegisterPagination,
} from '../../../../application/reporting/contracts/accounting-journal-register-response';

import type { AccountingReportJournalRow } from '../../../../application/reporting/read-models/accounting-report-journal-row';

export class AccountingJournalRegisterResponseMapper {
  /**
   * Maps an application Journal Register report into its REST representation.
   */
  public static toResponse(
    report: AccountingJournalRegisterReport,
  ): AccountingJournalRegisterReport {
    if (report === undefined || report === null) {
      throw new Error('Accounting Journal Register report is required.');
    }

    this.ensureValidDate(report.generatedAt, 'generated-at timestamp');

    if (report.entryDateFrom !== undefined) {
      this.ensureValidDate(report.entryDateFrom, 'entry-date start');
    }

    if (report.entryDateTo !== undefined) {
      this.ensureValidDate(report.entryDateTo, 'entry-date end');
    }

    if (
      report.entryDateFrom !== undefined &&
      report.entryDateTo !== undefined &&
      report.entryDateFrom.getTime() > report.entryDateTo.getTime()
    ) {
      throw new Error(
        'Accounting Journal Register entry-date start must not be after its end.',
      );
    }

    return {
      ...(report.entryDateFrom !== undefined
        ? { entryDateFrom: new Date(report.entryDateFrom.getTime()) }
        : {}),
      ...(report.entryDateTo !== undefined
        ? { entryDateTo: new Date(report.entryDateTo.getTime()) }
        : {}),
      journals: report.journals.map((journal) =>
        this.journalToResponse(journal),
      ),
      pagination: this.paginationToResponse(report.pagination),
      generatedAt: new Date(report.generatedAt.getTime()),
    };
  }

  /**
   * Maps pagination metadata without recalculating its values.
   */
  private static paginationToResponse(
    pagination: AccountingJournalRegisterPagination,
  ): AccountingJournalRegisterPagination {
    if (pagination === undefined || pagination === null) {
      throw new Error(
        'Accounting Journal Register pagination metadata is required.',
      );
    }

    return {
      page: pagination.page,
      pageSize: pagination.pageSize,
      totalItems: pagination.totalItems,
      totalPages: pagination.totalPages,
      hasNextPage: pagination.hasNextPage,
      hasPreviousPage: pagination.hasPreviousPage,
    };
  }

  /**
   * Maps a journal row while preserving its lifecycle and currency data.
   */
  private static journalToResponse(
    journal: AccountingReportJournalRow,
  ): AccountingReportJournalRow {
    if (journal === undefined || journal === null) {
      throw new Error('Accounting Journal Register journal row is required.');
    }

    this.ensureValidDate(journal.createdAt, 'journal creation timestamp');

    if (journal.postedAt !== undefined) {
      this.ensureValidDate(journal.postedAt, 'journal posting timestamp');
    }

    if (journal.reversedAt !== undefined) {
      this.ensureValidDate(journal.reversedAt, 'journal reversal timestamp');
    }

    if (
      typeof journal.currency !== 'string' ||
      !/^[A-Za-z]{3}$/.test(journal.currency.trim())
    ) {
      throw new Error(
        'Accounting Journal Register journal currency must be a valid three-letter code.',
      );
    }

    return {
      journalPublicId: journal.journalPublicId,
      journalReference: journal.journalReference,
      description: journal.description,
      status: journal.status,
      createdAt: new Date(journal.createdAt.getTime()),
      ...(journal.postedAt !== undefined
        ? { postedAt: new Date(journal.postedAt.getTime()) }
        : {}),
      ...(journal.reversedAt !== undefined
        ? { reversedAt: new Date(journal.reversedAt.getTime()) }
        : {}),
      totalDebits: journal.totalDebits,
      totalCredits: journal.totalCredits,
      currency: journal.currency,
    };
  }

  /**
   * Ensures a supplied date is a valid JavaScript Date.
   */
  private static ensureValidDate(date: Date, description: string): void {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
      throw new Error(
        `Accounting Journal Register ${description} must be a valid date.`,
      );
    }
  }
}

export default AccountingJournalRegisterResponseMapper;
