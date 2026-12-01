// -----------------------------------------------------------------------------
// Accounting — Prisma Report Read Repository
// -----------------------------------------------------------------------------
//
// Prisma implementation of AccountingReportReadRepository.
//
// Supported reports:
// - Trial Balance.
// - General Ledger.
// - Journal Register.
// - Income Statement.
// - Balance Sheet.
//
// Architecture:
// - implements the application reporting read port;
// - uses PrismaTransactionContext;
// - participates in an existing UnitOfWork transaction;
// - does not open its own transaction;
// - does not mutate persisted records;
// - does not use aggregate repositories;
// - rehydrates Accounting Account aggregates through the existing mapper;
// - delegates report construction to application projection services.
//
// Reporting rules:
// - entryDate is the authoritative reporting date;
// - periodPublicId is an additional journal-membership filter;
// - currencies remain separate;
// - historical as-of reports reconstruct journal eligibility at cutoff;
// - date-range reports include currently POSTED journals;
// - Journal Register preserves the journal's lifecycle status;
// - journalReference is mapped from journal.publicId.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Prisma
// -----------------------------------------------------------------------------

import { $Enums, Prisma } from '@prisma/client';

// -----------------------------------------------------------------------------
// Transaction Context
// -----------------------------------------------------------------------------

import {
  PrismaTransactionContext,
  type PrismaClientLike,
} from '../../../../../../infrastructure/database/prisma/prisma-transaction.context';

// -----------------------------------------------------------------------------
// Application — Reporting Port
// -----------------------------------------------------------------------------

import type { AccountingReportReadRepository } from '../../../../application/reporting/ports/accounting-report-read.repository';

// -----------------------------------------------------------------------------
// Application — Queries
// -----------------------------------------------------------------------------

import type {
  AccountingTrialBalanceQuery,
  AccountingGeneralLedgerQuery,
  AccountingJournalRegisterQuery,
  AccountingIncomeStatementQuery,
  AccountingBalanceSheetQuery,
} from '../../../../application/reporting/contracts/accounting-report-queries';

// -----------------------------------------------------------------------------
// Application — Response Contracts
// -----------------------------------------------------------------------------

import type { AccountingTrialBalanceReport } from '../../../../application/reporting/contracts/accounting-trial-balance-response';

import type { AccountingGeneralLedgerReport } from '../../../../application/reporting/contracts/accounting-general-ledger-response';

import type { AccountingJournalRegisterReport } from '../../../../application/reporting/contracts/accounting-journal-register-response';

import type { AccountingIncomeStatementReport } from '../../../../application/reporting/contracts/accounting-income-statement-response';

import type { AccountingBalanceSheetReport } from '../../../../application/reporting/contracts/accounting-balance-sheet-response';

// -----------------------------------------------------------------------------
// Application — Projection Services
// -----------------------------------------------------------------------------

import { AccountingTrialBalanceProjectionService } from '../../../../application/services/accounting-trial-balance-projection.service';

import { AccountingGeneralLedgerProjectionService } from '../../../../application/services/accounting-general-ledger-projection.service';

import { AccountingJournalRegisterProjectionService } from '../../../../application/services/accounting-journal-register-projection.service';

import { AccountingIncomeStatementProjectionService } from '../../../../application/services/accounting-income-statement-projection.service';

import { AccountingBalanceSheetProjectionService } from '../../../../application/services/accounting-balance-sheet-projection.service';

// -----------------------------------------------------------------------------
// Persistence — Account Mapper
// -----------------------------------------------------------------------------

import { AccountingAccountPrismaMapper } from '../mappers/accounting-account-prisma.mapper';

// =============================================================================
// Repository
// =============================================================================

@Injectable()
export class PrismaAccountingReportReadRepository implements AccountingReportReadRepository {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    private readonly transactionContext: PrismaTransactionContext,

    private readonly trialBalanceProjectionService: AccountingTrialBalanceProjectionService,

    private readonly generalLedgerProjectionService: AccountingGeneralLedgerProjectionService,

    private readonly journalRegisterProjectionService: AccountingJournalRegisterProjectionService,

    private readonly incomeStatementProjectionService: AccountingIncomeStatementProjectionService,

    private readonly balanceSheetProjectionService: AccountingBalanceSheetProjectionService,
  ) {}

  // ===========================================================================
  // Current Prisma Client
  // ===========================================================================

  /**
   * Resolves the Prisma client for the current execution context.
   *
   * - Inside UnitOfWork: returns the transaction-scoped Prisma client.
   * - Outside UnitOfWork: returns the root PrismaService.
   */
  private get prisma(): PrismaClientLike {
    return this.transactionContext.getClient();
  }

  // ===========================================================================
  // Trial Balance
  // ===========================================================================

  public async getTrialBalance(
    query: AccountingTrialBalanceQuery,
  ): Promise<AccountingTrialBalanceReport> {
    this.ensureAsOfQuery(query, 'Trial Balance');

    const asOfDate = new Date(query.asOfDate.getTime());

    const [accountRecords, journalLines] = await Promise.all([
      this.findActiveAccounts(),
      this.findHistoricalJournalLines(query, asOfDate),
    ]);

    const accounts = accountRecords.map((record) =>
      AccountingAccountPrismaMapper.toDomain(record),
    );

    const activity = journalLines.map((line) => ({
      accountId: line.accountId,
      currency: line.currency,
      debit:
        line.type === $Enums.AccountingJournalLineType.DEBIT ? line.amount : 0,
      credit:
        line.type === $Enums.AccountingJournalLineType.CREDIT ? line.amount : 0,
    }));

    return this.trialBalanceProjectionService.project({
      accounts,
      activity,
      ...(query.currency !== undefined ? { currency: query.currency } : {}),
      asOfDate,
      generatedAt: new Date(),
    });
  }

  // ===========================================================================
  // General Ledger
  // ===========================================================================

  public async getGeneralLedger(
    query: AccountingGeneralLedgerQuery,
  ): Promise<AccountingGeneralLedgerReport> {
    this.ensureDateRangeQuery(query, 'General Ledger');

    if (
      typeof query.accountPublicId !== 'string' ||
      query.accountPublicId.trim().length === 0
    ) {
      throw new Error(
        'Accounting General Ledger account public identifier is required.',
      );
    }

    const accountRecord = await this.prisma.accountingAccount.findUnique({
      where: {
        publicId: query.accountPublicId,
      },
    });

    if (accountRecord === null) {
      throw new Error(
        `Accounting account ${query.accountPublicId} was not found.`,
      );
    }

    const account = AccountingAccountPrismaMapper.toDomain(accountRecord);

    const [openingLines, transactionLines] = await Promise.all([
      query.entryDateFrom !== undefined
        ? this.findGeneralLedgerOpeningLines(query)
        : Promise.resolve([]),

      this.findGeneralLedgerTransactionLines(query),
    ]);

    const openingActivity = openingLines.map((line) => ({
      currency: line.currency,
      debit:
        line.type === $Enums.AccountingJournalLineType.DEBIT ? line.amount : 0,
      credit:
        line.type === $Enums.AccountingJournalLineType.CREDIT ? line.amount : 0,
    }));

    const transactions = transactionLines.map((line) => ({
      accountId: line.accountId,
      journalPublicId: line.entry.journal.publicId,

      // The journal public ID is the canonical journal reference.
      journalReference: line.entry.journal.publicId,

      journalEntryPublicId: line.entry.publicId,
      journalLinePublicId: line.publicId,
      entryDate: line.entry.entryDate,
      description: line.description ?? line.entry.description ?? '',

      debitAmount:
        line.type === $Enums.AccountingJournalLineType.DEBIT ? line.amount : 0,

      creditAmount:
        line.type === $Enums.AccountingJournalLineType.CREDIT ? line.amount : 0,

      currency: line.currency,
    }));

    return this.generalLedgerProjectionService.project({
      account,
      openingActivity,
      transactions,
      ...(query.currency !== undefined ? { currency: query.currency } : {}),
      ...(query.entryDateFrom !== undefined
        ? { entryDateFrom: new Date(query.entryDateFrom.getTime()) }
        : {}),
      ...(query.entryDateTo !== undefined
        ? { entryDateTo: new Date(query.entryDateTo.getTime()) }
        : {}),
      generatedAt: new Date(),
    });
  }

  // ===========================================================================
  // Journal Register
  // ===========================================================================

  public async getJournalRegister(
    query: AccountingJournalRegisterQuery,
  ): Promise<AccountingJournalRegisterReport> {
    this.ensureDateRangeQuery(query, 'Journal Register');
    this.ensurePagination(query.page, query.pageSize);

    const where = this.buildJournalRegisterWhere(query);

    const skip = (query.page - 1) * query.pageSize;

    const [totalItems, journalRecords] = await Promise.all([
      this.prisma.accountingJournal.count({
        where,
      }),

      this.prisma.accountingJournal.findMany({
        where,

        orderBy: [
          {
            createdAt: 'desc',
          },
          {
            publicId: 'asc',
          },
        ],

        skip,
        take: query.pageSize,

        select: {
          publicId: true,
          status: true,
          currency: true,
          createdAt: true,
          postedAt: true,
          reversedAt: true,

          entries: {
            where: this.buildEntryDateWhere(query),

            select: {
              description: true,

              lines: {
                select: {
                  type: true,
                  amount: true,
                },
              },
            },
          },
        },
      }),
    ]);

    const journals = journalRecords.map((journal) => {
      let totalDebits = 0;
      let totalCredits = 0;

      const descriptions: string[] = [];

      for (const entry of journal.entries) {
        if (
          typeof entry.description === 'string' &&
          entry.description.trim().length > 0
        ) {
          descriptions.push(entry.description.trim());
        }

        for (const line of entry.lines) {
          if (line.type === $Enums.AccountingJournalLineType.DEBIT) {
            totalDebits += line.amount;
          } else {
            totalCredits += line.amount;
          }
        }
      }

      return {
        journalPublicId: journal.publicId,

        // Option 1: publicId is the canonical journal reference.
        journalReference: journal.publicId,

        description: descriptions.join('; '),

        status: journal.status,

        createdAt: journal.createdAt,

        ...(journal.postedAt !== null ? { postedAt: journal.postedAt } : {}),

        ...(journal.reversedAt !== null
          ? { reversedAt: journal.reversedAt }
          : {}),

        totalDebits,
        totalCredits,
        currency: journal.currency,
      };
    });

    return this.journalRegisterProjectionService.project({
      journals,
      page: query.page,
      pageSize: query.pageSize,
      totalItems,

      ...(query.entryDateFrom !== undefined
        ? { entryDateFrom: new Date(query.entryDateFrom.getTime()) }
        : {}),

      ...(query.entryDateTo !== undefined
        ? { entryDateTo: new Date(query.entryDateTo.getTime()) }
        : {}),

      generatedAt: new Date(),
    });
  }

  // ===========================================================================
  // Income Statement
  // ===========================================================================

  public async getIncomeStatement(
    query: AccountingIncomeStatementQuery,
  ): Promise<AccountingIncomeStatementReport> {
    this.ensureDateRangeQuery(query, 'Income Statement');

    const [accountRecords, journalLines] = await Promise.all([
      this.findActiveAccounts(),

      this.findPostedJournalLines({
        ...query,
      }),
    ]);

    const accounts = accountRecords.map((record) =>
      AccountingAccountPrismaMapper.toDomain(record),
    );

    const activity = journalLines.map((line) => ({
      accountId: line.accountId,
      currency: line.currency,
      debit:
        line.type === $Enums.AccountingJournalLineType.DEBIT ? line.amount : 0,
      credit:
        line.type === $Enums.AccountingJournalLineType.CREDIT ? line.amount : 0,
    }));

    return this.incomeStatementProjectionService.project({
      accounts,
      activity,
      ...(query.currency !== undefined ? { currency: query.currency } : {}),

      ...(query.entryDateFrom !== undefined
        ? { entryDateFrom: new Date(query.entryDateFrom.getTime()) }
        : {}),

      ...(query.entryDateTo !== undefined
        ? { entryDateTo: new Date(query.entryDateTo.getTime()) }
        : {}),

      generatedAt: new Date(),
    });
  }

  // ===========================================================================
  // Balance Sheet
  // ===========================================================================

  public async getBalanceSheet(
    query: AccountingBalanceSheetQuery,
  ): Promise<AccountingBalanceSheetReport> {
    this.ensureAsOfQuery(query, 'Balance Sheet');

    const asOfDate = new Date(query.asOfDate.getTime());

    const [accountRecords, journalLines] = await Promise.all([
      this.findActiveAccounts(),
      this.findHistoricalJournalLines(query, asOfDate),
    ]);

    const accounts = accountRecords.map((record) =>
      AccountingAccountPrismaMapper.toDomain(record),
    );

    const activity = journalLines.map((line) => ({
      accountId: line.accountId,
      currency: line.currency,
      debit:
        line.type === $Enums.AccountingJournalLineType.DEBIT ? line.amount : 0,
      credit:
        line.type === $Enums.AccountingJournalLineType.CREDIT ? line.amount : 0,
    }));

    return this.balanceSheetProjectionService.project({
      accounts,
      activity,
      ...(query.currency !== undefined ? { currency: query.currency } : {}),
      asOfDate,
      generatedAt: new Date(),
    });
  }

  // ===========================================================================
  // Active Accounts
  // ===========================================================================

  /**
   * Retrieves all active accounts independently of journal activity.
   *
   * Projection services decide which account types belong in each report.
   */
  private async findActiveAccounts() {
    return this.prisma.accountingAccount.findMany({
      where: {
        status: $Enums.AccountingAccountStatus.ACTIVE,
      },

      orderBy: {
        code: 'asc',
      },
    });
  }

  // ===========================================================================
  // Historical Journal Lines
  // ===========================================================================

  /**
   * Retrieves journal lines contributing to an as-of report.
   *
   * Historical eligibility:
   *
   * POSTED:
   * - postedAt <= asOfDate;
   * - reversedAt is null.
   *
   * REVERSED:
   * - postedAt <= asOfDate;
   * - reversedAt > asOfDate.
   *
   * Each journal entry is independently restricted by entryDate.
   */
  private async findHistoricalJournalLines(
    query: AccountingTrialBalanceQuery | AccountingBalanceSheetQuery,
    asOfDate: Date,
  ) {
    const journalWhere = this.buildHistoricalJournalWhere(
      query.periodPublicId,
      asOfDate,
    );

    const where = {
      ...(query.currency !== undefined
        ? {
            currency: query.currency.trim().toUpperCase(),
          }
        : {}),

      entry: {
        is: {
          entryDate: {
            lte: asOfDate,
          },

          journal: {
            is: journalWhere,
          },
        },
      },
    } satisfies Prisma.AccountingJournalLineWhereInput;

    return this.prisma.accountingJournalLine.findMany({
      where,

      select: {
        accountId: true,
        currency: true,
        type: true,
        amount: true,
      },
    });
  }

  // ===========================================================================
  // Historical Journal Eligibility
  // ===========================================================================

  private buildHistoricalJournalWhere(
    periodPublicId: string | undefined,
    asOfDate: Date,
  ): Prisma.AccountingJournalWhereInput {
    return {
      OR: [
        {
          status: $Enums.AccountingJournalStatus.POSTED,
          postedAt: {
            lte: asOfDate,
          },
          reversedAt: null,
        },

        {
          status: $Enums.AccountingJournalStatus.REVERSED,
          postedAt: {
            lte: asOfDate,
          },
          reversedAt: {
            gt: asOfDate,
          },
        },
      ],

      ...(periodPublicId !== undefined
        ? {
            period: {
              is: {
                publicId: periodPublicId,
              },
            },
          }
        : {}),
    };
  }

  // ===========================================================================
  // Posted Journal Lines — Date Range Reports
  // ===========================================================================

  /**
   * Retrieves currently posted journal lines for date-range reports.
   *
   * The entry date range is applied to each individual entry.
   * Currency filtering is applied to the journal line currency.
   */
  private async findPostedJournalLines(
    query: AccountingIncomeStatementQuery | AccountingGeneralLedgerQuery,
  ) {
    const where = {
      ...(query.currency !== undefined
        ? {
            currency: query.currency.trim().toUpperCase(),
          }
        : {}),

      entry: {
        is: {
          ...this.buildEntryDateWhere(query),

          journal: {
            is: this.buildPostedJournalWhere(query.periodPublicId),
          },
        },
      },
    } satisfies Prisma.AccountingJournalLineWhereInput;

    return this.prisma.accountingJournalLine.findMany({
      where,

      select: {
        accountId: true,
        currency: true,
        type: true,
        amount: true,
      },
    });
  }

  // ===========================================================================
  // Posted Journal Eligibility
  // ===========================================================================

  private buildPostedJournalWhere(
    periodPublicId: string | undefined,
  ): Prisma.AccountingJournalWhereInput {
    return {
      status: $Enums.AccountingJournalStatus.POSTED,

      reversedAt: null,

      ...(periodPublicId !== undefined
        ? {
            period: {
              is: {
                publicId: periodPublicId,
              },
            },
          }
        : {}),
    };
  }

  // ===========================================================================
  // General Ledger — Opening Activity
  // ===========================================================================

  /**
   * Retrieves activity before entryDateFrom.
   *
   * Opening activity is calculated independently of the displayed
   * transaction range.
   */
  private async findGeneralLedgerOpeningLines(
    query: AccountingGeneralLedgerQuery,
  ) {
    const where = {
      account: {
        is: {
          publicId: query.accountPublicId,
        },
      },

      ...(query.currency !== undefined
        ? {
            currency: query.currency.trim().toUpperCase(),
          }
        : {}),

      entry: {
        is: {
          entryDate: {
            lt: query.entryDateFrom!,
          },

          journal: {
            is: this.buildPostedJournalWhere(query.periodPublicId),
          },
        },
      },
    } satisfies Prisma.AccountingJournalLineWhereInput;

    return this.prisma.accountingJournalLine.findMany({
      where,

      select: {
        currency: true,
        type: true,
        amount: true,
      },
    });
  }

  // ===========================================================================
  // General Ledger — Transactions
  // ===========================================================================

  /**
   * Retrieves transactions for the requested account and date range.
   *
   * Opening activity is intentionally excluded from this query.
   */
  private async findGeneralLedgerTransactionLines(
    query: AccountingGeneralLedgerQuery,
  ) {
    const where = {
      account: {
        is: {
          publicId: query.accountPublicId,
        },
      },

      ...(query.currency !== undefined
        ? {
            currency: query.currency.trim().toUpperCase(),
          }
        : {}),

      entry: {
        is: {
          ...this.buildEntryDateWhere(query),

          journal: {
            is: this.buildPostedJournalWhere(query.periodPublicId),
          },
        },
      },
    } satisfies Prisma.AccountingJournalLineWhereInput;

    return this.prisma.accountingJournalLine.findMany({
      where,

      orderBy: [
        {
          entry: {
            entryDate: 'asc',
          },
        },
        {
          entry: {
            publicId: 'asc',
          },
        },
        {
          publicId: 'asc',
        },
      ],

      select: {
        publicId: true,
        accountId: true,
        description: true,
        currency: true,
        type: true,
        amount: true,

        entry: {
          select: {
            publicId: true,
            entryDate: true,
            description: true,

            journal: {
              select: {
                publicId: true,
              },
            },
          },
        },
      },
    });
  }

  // ===========================================================================
  // Journal Register — Filters
  // ===========================================================================

  /**
   * Journal Register preserves all lifecycle statuses.
   *
   * Its date filter is based on matching journal entries, not posting dates.
   */
  private buildJournalRegisterWhere(
    query: AccountingJournalRegisterQuery,
  ): Prisma.AccountingJournalWhereInput {
    return {
      ...(query.currency !== undefined
        ? {
            currency: query.currency.trim().toUpperCase(),
          }
        : {}),

      ...(query.periodPublicId !== undefined
        ? {
            period: {
              is: {
                publicId: query.periodPublicId,
              },
            },
          }
        : {}),

      entries: {
        some: this.buildEntryDateWhere(query),
      },
    };
  }

  // ===========================================================================
  // Entry Date Filters
  // ===========================================================================

  /**
   * Builds inclusive entry-date filters.
   *
   * An entry without a requested boundary is not restricted by that boundary.
   */
  private buildEntryDateWhere(query: {
    readonly entryDateFrom?: Date | undefined;
    readonly entryDateTo?: Date | undefined;
  }): Prisma.AccountingJournalEntryWhereInput {
    return {
      ...(query.entryDateFrom !== undefined || query.entryDateTo !== undefined
        ? {
            entryDate: {
              ...(query.entryDateFrom !== undefined
                ? { gte: query.entryDateFrom }
                : {}),

              ...(query.entryDateTo !== undefined
                ? { lte: query.entryDateTo }
                : {}),
            },
          }
        : {}),
    };
  }

  // ===========================================================================
  // Query Validation
  // ===========================================================================

  private ensureAsOfQuery(
    query: AccountingTrialBalanceQuery | AccountingBalanceSheetQuery,
    reportName: string,
  ): void {
    if (query === undefined || query === null) {
      throw new Error(`Accounting ${reportName} query is required.`);
    }

    this.ensureValidDate(query.asOfDate, reportName, 'as-of date');
    this.ensureOptionalFilters(query, reportName);
  }

  private ensureDateRangeQuery(
    query:
      | AccountingGeneralLedgerQuery
      | AccountingJournalRegisterQuery
      | AccountingIncomeStatementQuery,
    reportName: string,
  ): void {
    if (query === undefined || query === null) {
      throw new Error(`Accounting ${reportName} query is required.`);
    }

    if (query.entryDateFrom !== undefined) {
      this.ensureValidDate(query.entryDateFrom, reportName, 'entry-date start');
    }

    if (query.entryDateTo !== undefined) {
      this.ensureValidDate(query.entryDateTo, reportName, 'entry-date end');
    }

    if (
      query.entryDateFrom !== undefined &&
      query.entryDateTo !== undefined &&
      query.entryDateFrom.getTime() > query.entryDateTo.getTime()
    ) {
      throw new Error(
        `Accounting ${reportName} entry-date start must not be after its end.`,
      );
    }

    this.ensureOptionalFilters(query, reportName);
  }

  private ensureOptionalFilters(
    query: {
      readonly currency?: string | undefined;
      readonly periodPublicId?: string | undefined;
    },
    reportName: string,
  ): void {
    if (
      query.currency !== undefined &&
      (typeof query.currency !== 'string' ||
        !/^[A-Za-z]{3}$/.test(query.currency.trim()))
    ) {
      throw new Error(
        `Accounting ${reportName} currency must be a valid three-letter code.`,
      );
    }

    if (
      query.periodPublicId !== undefined &&
      (typeof query.periodPublicId !== 'string' ||
        query.periodPublicId.trim().length === 0)
    ) {
      throw new Error(
        `Accounting ${reportName} period public identifier must be non-empty.`,
      );
    }
  }

  private ensurePagination(page: number, pageSize: number): void {
    if (!Number.isSafeInteger(page) || page < 1) {
      throw new Error(
        'Accounting Journal Register page must be a positive integer.',
      );
    }

    if (!Number.isSafeInteger(pageSize) || pageSize < 1) {
      throw new Error(
        'Accounting Journal Register page size must be a positive integer.',
      );
    }
  }

  private ensureValidDate(
    date: Date,
    reportName: string,
    description: string,
  ): void {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
      throw new Error(
        `Accounting ${reportName} ${description} must be a valid date.`,
      );
    }
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default PrismaAccountingReportReadRepository;
