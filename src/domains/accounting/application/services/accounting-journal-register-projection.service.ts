// -----------------------------------------------------------------------------
// Accounting Journal Register Projection Service
// -----------------------------------------------------------------------------
//
// Pure application service for constructing the Accounting Journal Register.
//
// Responsibilities:
// - project journal records into Journal Register rows;
// - preserve journal lifecycle status;
// - preserve separate currency identities;
// - preserve debit and credit totals;
// - construct pagination metadata;
// - preserve reporting date-range criteria;
// - produce the Journal Register response contract.
//
// Architecture:
// - consumes pre-filtered journal register records;
// - consumes the requested pagination criteria;
// - consumes the total count of matching records;
// - does not access repositories;
// - does not access Prisma;
// - does not retrieve or filter journal data;
// - does not mutate Accounting aggregates.
//
// Pagination retrieval and ordering remain infrastructure responsibilities.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Reporting Contracts
// -----------------------------------------------------------------------------

import type {
  AccountingJournalRegisterPagination,
  AccountingJournalRegisterReport,
} from '../../application/reporting/contracts/accounting-journal-register-response';

import type { AccountingReportJournalRow } from '../../application/reporting/read-models/accounting-report-journal-row';

// -----------------------------------------------------------------------------
// Reporting Calculation
// -----------------------------------------------------------------------------

import { AccountingReportCalculationService } from './accounting-report-calculation.service';

// =============================================================================
// Projection Input
// =============================================================================

export interface AccountingJournalRegisterProjectionInput {
  /**
   * Journal records for the requested page.
   *
   * The repository is responsible for applying:
   * - journal lifecycle eligibility;
   * - entry-date filtering;
   * - optional currency filtering;
   * - optional period membership filtering;
   * - deterministic ordering;
   * - database pagination.
   */
  readonly journals: readonly AccountingReportJournalRow[];

  /**
   * One-based requested page number.
   */
  readonly page: number;

  /**
   * Maximum number of records per page.
   */
  readonly pageSize: number;

  /**
   * Total number of records matching the filters,
   * before pagination is applied.
   */
  readonly totalItems: number;

  readonly entryDateFrom?: Date;
  readonly entryDateTo?: Date;

  readonly generatedAt: Date;
}

// =============================================================================
// Service
// =============================================================================

@Injectable()
export class AccountingJournalRegisterProjectionService {
  // ---------------------------------------------------------------------------
  // Projection
  // ---------------------------------------------------------------------------

  public project(
    input: AccountingJournalRegisterProjectionInput,
  ): AccountingJournalRegisterReport {
    this.ensureInput(input);

    const journals = input.journals.map((journal) =>
      this.projectJournal(journal),
    );

    return {
      ...(input.entryDateFrom !== undefined
        ? { entryDateFrom: new Date(input.entryDateFrom.getTime()) }
        : {}),

      ...(input.entryDateTo !== undefined
        ? { entryDateTo: new Date(input.entryDateTo.getTime()) }
        : {}),

      journals,

      pagination: this.projectPagination(
        input.page,
        input.pageSize,
        input.totalItems,
      ),

      generatedAt: new Date(input.generatedAt.getTime()),
    };
  }

  // ---------------------------------------------------------------------------
  // Journal Projection
  // ---------------------------------------------------------------------------

  private projectJournal(
    journal: AccountingReportJournalRow,
  ): AccountingReportJournalRow {
    this.ensureJournal(journal);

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
      currency: this.normalizeCurrency(journal.currency),
    };
  }

  // ---------------------------------------------------------------------------
  // Pagination Projection
  // ---------------------------------------------------------------------------

  private projectPagination(
    page: number,
    pageSize: number,
    totalItems: number,
  ): AccountingJournalRegisterPagination {
    const totalPages = Math.ceil(totalItems / pageSize);

    return {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1 && totalItems > 0,
    };
  }

  // ---------------------------------------------------------------------------
  // Currency Normalization
  // ---------------------------------------------------------------------------

  private normalizeCurrency(currency: string): string {
    const normalized = currency.trim().toUpperCase();

    if (!/^[A-Z]{3}$/.test(normalized)) {
      throw new Error(
        'Accounting Journal Register currency must be a valid three-letter code.',
      );
    }

    return normalized;
  }

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  private ensureInput(input: AccountingJournalRegisterProjectionInput): void {
    if (input === undefined || input === null) {
      throw new Error(
        'Accounting Journal Register projection input is required.',
      );
    }

    if (!Array.isArray(input.journals)) {
      throw new Error('Accounting Journal Register journals must be an array.');
    }

    if (!Number.isSafeInteger(input.page) || input.page < 1) {
      throw new Error(
        'Accounting Journal Register page must be a positive integer.',
      );
    }

    if (!Number.isSafeInteger(input.pageSize) || input.pageSize < 1) {
      throw new Error(
        'Accounting Journal Register page size must be a positive integer.',
      );
    }

    if (!Number.isSafeInteger(input.totalItems) || input.totalItems < 0) {
      throw new Error(
        'Accounting Journal Register total items must be a non-negative safe integer.',
      );
    }

    if (input.journals.length > input.pageSize) {
      throw new Error(
        'Accounting Journal Register contains more records than the requested page size.',
      );
    }

    if (input.journals.length > input.totalItems) {
      throw new Error(
        'Accounting Journal Register page records exceed the total matching records.',
      );
    }

    if (input.entryDateFrom !== undefined) {
      this.ensureValidDate(input.entryDateFrom, 'entry-date start');
    }

    if (input.entryDateTo !== undefined) {
      this.ensureValidDate(input.entryDateTo, 'entry-date end');
    }

    if (
      input.entryDateFrom !== undefined &&
      input.entryDateTo !== undefined &&
      input.entryDateFrom.getTime() > input.entryDateTo.getTime()
    ) {
      throw new Error(
        'Accounting Journal Register entry-date start must not be after its end.',
      );
    }

    this.ensureValidDate(input.generatedAt, 'generation date');
  }

  private ensureJournal(journal: AccountingReportJournalRow): void {
    if (
      journal === undefined ||
      journal === null ||
      typeof journal.journalPublicId !== 'string' ||
      journal.journalPublicId.trim().length === 0 ||
      typeof journal.journalReference !== 'string' ||
      typeof journal.description !== 'string'
    ) {
      throw new Error(
        'Accounting Journal Register contains invalid journal identity or description data.',
      );
    }

    if (
      journal.status !== 'DRAFT' &&
      journal.status !== 'POSTED' &&
      journal.status !== 'REVERSED'
    ) {
      throw new Error(
        'Accounting Journal Register contains an unsupported journal status.',
      );
    }

    this.ensureValidDate(journal.createdAt, 'journal creation date');

    if (journal.postedAt !== undefined) {
      this.ensureValidDate(journal.postedAt, 'journal posting date');
    }

    if (journal.reversedAt !== undefined) {
      this.ensureValidDate(journal.reversedAt, 'journal reversal date');
    }

    this.normalizeCurrency(journal.currency);

    AccountingReportCalculationService.addAmounts(0, journal.totalDebits);

    AccountingReportCalculationService.addAmounts(0, journal.totalCredits);
  }

  private ensureValidDate(date: Date, description: string): void {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
      throw new Error(
        `Accounting Journal Register ${description} must be a valid date.`,
      );
    }
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AccountingJournalRegisterProjectionService;
