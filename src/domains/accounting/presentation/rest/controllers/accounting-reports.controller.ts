/**
 * -----------------------------------------------------------------------------
 * Accounting — Reports HTTP Controller
 * -----------------------------------------------------------------------------
 *
 * REST controller for read-only Accounting reports.
 *
 * Supported reports:
 * - Trial Balance;
 * - General Ledger;
 * - Journal Register;
 * - Income Statement;
 * - Balance Sheet.
 *
 * Responsibilities:
 * - HTTP transport and query parameter handling;
 * - validation and conversion of transport primitives;
 * - construction and dispatch of application reporting queries;
 * - mapping application reports into REST responses.
 *
 * The controller does NOT:
 * - access Prisma or repositories;
 * - perform accounting calculations;
 * - calculate balances or report totals;
 * - combine different currencies;
 * - determine journal eligibility;
 * - apply reporting lifecycle rules.
 *
 * Reporting retrieval belongs to application query handlers.
 * Reporting calculations belong to application projection services.
 *
 * -----------------------------------------------------------------------------
 *
 * Routes:
 *
 * GET /accounting/reports/trial-balance
 * GET /accounting/reports/general-ledger
 * GET /accounting/reports/journal-register
 * GET /accounting/reports/income-statement
 * GET /accounting/reports/balance-sheet
 *
 * -----------------------------------------------------------------------------
 *
 * Date handling:
 *
 * Date parameters must be ISO 8601 date-time strings containing an explicit
 * timezone, either Z or a numeric timezone offset.
 *
 * Date-only values are not interpreted in the server's timezone.
 *
 * Entry-date ranges are validated so that entryDateFrom cannot be later
 * than entryDateTo.
 *
 * -----------------------------------------------------------------------------
 *
 * Security:
 *
 * JWT authentication and Accounting Report permissions are enforced at
 * the HTTP boundary.
 *
 * -----------------------------------------------------------------------------
 */

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import {
  BadRequestException,
  Controller,
  Get,
  Inject,
  Query,
  UseGuards,
} from '@nestjs/common';

// -----------------------------------------------------------------------------
// Swagger
// -----------------------------------------------------------------------------

import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

// -----------------------------------------------------------------------------
// Foundation — Application
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Foundation — Security
// -----------------------------------------------------------------------------

import {
  JwtAuthGuard,
  PermissionsGuard,
  RequirePermissions,
} from '../../../../../foundation/security/auth';

// -----------------------------------------------------------------------------
// Accounting — Application
// -----------------------------------------------------------------------------

import { ACCOUNTING_TOKENS } from '../../../application/accounting.tokens';

// -----------------------------------------------------------------------------
// Accounting — Reporting Queries
// -----------------------------------------------------------------------------

import type {
  AccountingTrialBalanceQuery,
  AccountingGeneralLedgerQuery,
  AccountingJournalRegisterQuery,
  AccountingIncomeStatementQuery,
  AccountingBalanceSheetQuery,
} from '../../../application/reporting/contracts/accounting-report-queries';

// -----------------------------------------------------------------------------
// Accounting — Reporting Responses
// -----------------------------------------------------------------------------

import type { AccountingTrialBalanceReport } from '../../../application/reporting/contracts/accounting-trial-balance-response';

import type { AccountingGeneralLedgerReport } from '../../../application/reporting/contracts/accounting-general-ledger-response';

import type { AccountingJournalRegisterReport } from '../../../application/reporting/contracts/accounting-journal-register-response';

import type { AccountingIncomeStatementReport } from '../../../application/reporting/contracts/accounting-income-statement-response';

import type { AccountingBalanceSheetReport } from '../../../application/reporting/contracts/accounting-balance-sheet-response';

// -----------------------------------------------------------------------------
// Accounting — Reporting Response Mappers
// -----------------------------------------------------------------------------

import { AccountingTrialBalanceResponseMapper } from '../mappers/reporting/accounting-trial-balance-response.mapper';

import { AccountingGeneralLedgerResponseMapper } from '../mappers/reporting/accounting-general-ledger-response.mapper';

import { AccountingJournalRegisterResponseMapper } from '../mappers/reporting/accounting-journal-register-response.mapper';

import { AccountingIncomeStatementResponseMapper } from '../mappers/reporting/accounting-income-statement-response.mapper';

import { AccountingBalanceSheetResponseMapper } from '../mappers/reporting/accounting-balance-sheet-response.mapper';

// =============================================================================
// Controller
// =============================================================================

@ApiTags('Accounting Reports')
@ApiBearerAuth()
@Controller('accounting/reports')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class AccountingReportsController {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    // -------------------------------------------------------------------------
    // Reporting Query Handlers
    // -------------------------------------------------------------------------

    @Inject(ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_TRIAL_BALANCE)
    private readonly getTrialBalanceHandler: QueryHandler<
      AccountingTrialBalanceQuery,
      AccountingTrialBalanceReport
    >,

    @Inject(ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_GENERAL_LEDGER)
    private readonly getGeneralLedgerHandler: QueryHandler<
      AccountingGeneralLedgerQuery,
      AccountingGeneralLedgerReport
    >,

    @Inject(ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_JOURNAL_REGISTER)
    private readonly getJournalRegisterHandler: QueryHandler<
      AccountingJournalRegisterQuery,
      AccountingJournalRegisterReport
    >,

    @Inject(ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_INCOME_STATEMENT)
    private readonly getIncomeStatementHandler: QueryHandler<
      AccountingIncomeStatementQuery,
      AccountingIncomeStatementReport
    >,

    @Inject(ACCOUNTING_TOKENS.QUERY_HANDLERS.GET_ACCOUNTING_BALANCE_SHEET)
    private readonly getBalanceSheetHandler: QueryHandler<
      AccountingBalanceSheetQuery,
      AccountingBalanceSheetReport
    >,
  ) {}

  // ===========================================================================
  // Trial Balance
  // ===========================================================================

  /**
   * Retrieve the Accounting Trial Balance.
   *
   * GET /accounting/reports/trial-balance
   *
   * Reports account balances as of the supplied cutoff timestamp.
   */
  @Get('trial-balance')
  @RequirePermissions('accounting-report:read')
  @ApiOperation({
    summary: 'Get Accounting Trial Balance',
    description:
      'Retrieves active account balances as of an inclusive reporting cutoff timestamp, with separate currency sections.',
  })
  public async getTrialBalance(
    @Query('asOfDate') asOfDate: string,
    @Query('currency') currency?: string,
    @Query('periodPublicId') periodPublicId?: string,
  ): Promise<AccountingTrialBalanceReport> {
    const query: AccountingTrialBalanceQuery = {
      asOfDate: this.parseRequiredDate(asOfDate, 'asOfDate'),
      ...(currency !== undefined
        ? { currency: this.parseCurrency(currency) }
        : {}),
      ...(periodPublicId !== undefined
        ? {
            periodPublicId: this.parseIdentifier(
              periodPublicId,
              'periodPublicId',
            ),
          }
        : {}),
    };

    const report = await this.getTrialBalanceHandler.execute(query);

    return AccountingTrialBalanceResponseMapper.toResponse(report);
  }

  // ===========================================================================
  // General Ledger
  // ===========================================================================

  /**
   * Retrieve the General Ledger for a specific Accounting Account.
   *
   * GET /accounting/reports/general-ledger
   */
  @Get('general-ledger')
  @RequirePermissions('accounting-report:read')
  @ApiOperation({
    summary: 'Get Accounting General Ledger',
    description:
      'Retrieves account transactions, opening balances, running balances and closing balances within the requested entry-date range.',
  })
  public async getGeneralLedger(
    @Query('accountPublicId') accountPublicId: string,
    @Query('entryDateFrom') entryDateFrom?: string,
    @Query('entryDateTo') entryDateTo?: string,
    @Query('currency') currency?: string,
    @Query('periodPublicId') periodPublicId?: string,
  ): Promise<AccountingGeneralLedgerReport> {
    const parsedEntryDateFrom =
      entryDateFrom !== undefined
        ? this.parseRequiredDate(entryDateFrom, 'entryDateFrom')
        : undefined;

    const parsedEntryDateTo =
      entryDateTo !== undefined
        ? this.parseRequiredDate(entryDateTo, 'entryDateTo')
        : undefined;

    this.validateDateRange(parsedEntryDateFrom, parsedEntryDateTo);

    const query: AccountingGeneralLedgerQuery = {
      accountPublicId: this.parseIdentifier(accountPublicId, 'accountPublicId'),
      ...(parsedEntryDateFrom !== undefined
        ? { entryDateFrom: parsedEntryDateFrom }
        : {}),
      ...(parsedEntryDateTo !== undefined
        ? { entryDateTo: parsedEntryDateTo }
        : {}),
      ...(currency !== undefined
        ? { currency: this.parseCurrency(currency) }
        : {}),
      ...(periodPublicId !== undefined
        ? {
            periodPublicId: this.parseIdentifier(
              periodPublicId,
              'periodPublicId',
            ),
          }
        : {}),
    };

    const report = await this.getGeneralLedgerHandler.execute(query);

    return AccountingGeneralLedgerResponseMapper.toResponse(report);
  }

  // ===========================================================================
  // Journal Register
  // ===========================================================================

  /**
   * Retrieve the Accounting Journal Register.
   *
   * GET /accounting/reports/journal-register
   */
  @Get('journal-register')
  @RequirePermissions('accounting-report:read')
  @ApiOperation({
    summary: 'Get Accounting Journal Register',
    description:
      'Retrieves journals matching the requested filters and pagination criteria.',
  })
  public async getJournalRegister(
    @Query('page') page: string,
    @Query('pageSize') pageSize: string,
    @Query('entryDateFrom') entryDateFrom?: string,
    @Query('entryDateTo') entryDateTo?: string,
    @Query('currency') currency?: string,
    @Query('periodPublicId') periodPublicId?: string,
  ): Promise<AccountingJournalRegisterReport> {
    const parsedEntryDateFrom =
      entryDateFrom !== undefined
        ? this.parseRequiredDate(entryDateFrom, 'entryDateFrom')
        : undefined;

    const parsedEntryDateTo =
      entryDateTo !== undefined
        ? this.parseRequiredDate(entryDateTo, 'entryDateTo')
        : undefined;

    this.validateDateRange(parsedEntryDateFrom, parsedEntryDateTo);

    const query: AccountingJournalRegisterQuery = {
      page: this.parsePositiveInteger(page, 'page'),
      pageSize: this.parsePositiveInteger(pageSize, 'pageSize'),
      ...(parsedEntryDateFrom !== undefined
        ? { entryDateFrom: parsedEntryDateFrom }
        : {}),
      ...(parsedEntryDateTo !== undefined
        ? { entryDateTo: parsedEntryDateTo }
        : {}),
      ...(currency !== undefined
        ? { currency: this.parseCurrency(currency) }
        : {}),
      ...(periodPublicId !== undefined
        ? {
            periodPublicId: this.parseIdentifier(
              periodPublicId,
              'periodPublicId',
            ),
          }
        : {}),
    };

    const report = await this.getJournalRegisterHandler.execute(query);

    return AccountingJournalRegisterResponseMapper.toResponse(report);
  }

  // ===========================================================================
  // Income Statement
  // ===========================================================================

  /**
   * Retrieve the Accounting Income Statement.
   *
   * GET /accounting/reports/income-statement
   */
  @Get('income-statement')
  @RequirePermissions('accounting-report:read')
  @ApiOperation({
    summary: 'Get Accounting Income Statement',
    description:
      'Retrieves revenue, expenses and net income within the requested entry-date range, separated by currency.',
  })
  public async getIncomeStatement(
    @Query('entryDateFrom') entryDateFrom?: string,
    @Query('entryDateTo') entryDateTo?: string,
    @Query('currency') currency?: string,
    @Query('periodPublicId') periodPublicId?: string,
  ): Promise<AccountingIncomeStatementReport> {
    const parsedEntryDateFrom =
      entryDateFrom !== undefined
        ? this.parseRequiredDate(entryDateFrom, 'entryDateFrom')
        : undefined;

    const parsedEntryDateTo =
      entryDateTo !== undefined
        ? this.parseRequiredDate(entryDateTo, 'entryDateTo')
        : undefined;

    this.validateDateRange(parsedEntryDateFrom, parsedEntryDateTo);

    const query: AccountingIncomeStatementQuery = {
      ...(parsedEntryDateFrom !== undefined
        ? { entryDateFrom: parsedEntryDateFrom }
        : {}),
      ...(parsedEntryDateTo !== undefined
        ? { entryDateTo: parsedEntryDateTo }
        : {}),
      ...(currency !== undefined
        ? { currency: this.parseCurrency(currency) }
        : {}),
      ...(periodPublicId !== undefined
        ? {
            periodPublicId: this.parseIdentifier(
              periodPublicId,
              'periodPublicId',
            ),
          }
        : {}),
    };

    const report = await this.getIncomeStatementHandler.execute(query);

    return AccountingIncomeStatementResponseMapper.toResponse(report);
  }

  // ===========================================================================
  // Balance Sheet
  // ===========================================================================

  /**
   * Retrieve the Accounting Balance Sheet.
   *
   * GET /accounting/reports/balance-sheet
   */
  @Get('balance-sheet')
  @RequirePermissions('accounting-report:read')
  @ApiOperation({
    summary: 'Get Accounting Balance Sheet',
    description:
      'Retrieves asset, liability and equity balances as of an inclusive reporting cutoff timestamp, separated by currency.',
  })
  public async getBalanceSheet(
    @Query('asOfDate') asOfDate: string,
    @Query('currency') currency?: string,
    @Query('periodPublicId') periodPublicId?: string,
  ): Promise<AccountingBalanceSheetReport> {
    const query: AccountingBalanceSheetQuery = {
      asOfDate: this.parseRequiredDate(asOfDate, 'asOfDate'),
      ...(currency !== undefined
        ? { currency: this.parseCurrency(currency) }
        : {}),
      ...(periodPublicId !== undefined
        ? {
            periodPublicId: this.parseIdentifier(
              periodPublicId,
              'periodPublicId',
            ),
          }
        : {}),
    };

    const report = await this.getBalanceSheetHandler.execute(query);

    return AccountingBalanceSheetResponseMapper.toResponse(report);
  }

  // ===========================================================================
  // Transport Validation
  // ===========================================================================

  /**
   * Parses a required ISO 8601 date-time string with an explicit timezone.
   *
   * Date-only values are intentionally rejected.
   */
  private parseRequiredDate(value: string, field: string): Date {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new BadRequestException(`${field} is required.`);
    }

    const normalized = value.trim();

    const isoDateTimePattern =
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/i;

    if (!isoDateTimePattern.test(normalized)) {
      throw new BadRequestException(
        `${field} must be an ISO 8601 date-time with an explicit timezone.`,
      );
    }

    const date = new Date(normalized);

    if (!Number.isFinite(date.getTime())) {
      throw new BadRequestException(
        `${field} must be a valid ISO 8601 date-time.`,
      );
    }

    return date;
  }

  /**
   * Validates an optional entry-date range.
   */
  private validateDateRange(entryDateFrom?: Date, entryDateTo?: Date): void {
    if (
      entryDateFrom !== undefined &&
      entryDateTo !== undefined &&
      entryDateFrom.getTime() > entryDateTo.getTime()
    ) {
      throw new BadRequestException(
        'entryDateFrom must be earlier than or equal to entryDateTo.',
      );
    }
  }

  /**
   * Parses an optional ISO currency code.
   */
  private parseCurrency(value: string): string {
    if (typeof value !== 'string') {
      throw new BadRequestException('Currency must be a string.');
    }

    const currency = value.trim().toUpperCase();

    if (!/^[A-Z]{3}$/.test(currency)) {
      throw new BadRequestException(
        'Currency must be a valid three-letter code.',
      );
    }

    return currency;
  }

  /**
   * Parses a required non-empty public identifier.
   */
  private parseIdentifier(value: string, field: string): string {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new BadRequestException(`${field} must be a non-empty identifier.`);
    }

    return value.trim();
  }

  /**
   * Parses a positive safe integer query parameter.
   */
  private parsePositiveInteger(value: string, field: string): number {
    if (typeof value !== 'string') {
      throw new BadRequestException(`${field} must be a positive integer.`);
    }

    const normalized = value.trim();

    if (!/^[1-9]\d*$/.test(normalized)) {
      throw new BadRequestException(`${field} must be a positive integer.`);
    }

    const parsed = Number(normalized);

    if (!Number.isSafeInteger(parsed)) {
      throw new BadRequestException(
        `${field} exceeds the supported integer range.`,
      );
    }

    return parsed;
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AccountingReportsController;
