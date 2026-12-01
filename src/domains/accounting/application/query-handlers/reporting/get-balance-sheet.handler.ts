// -----------------------------------------------------------------------------
// Accounting — Get Balance Sheet Handler
// -----------------------------------------------------------------------------
//
// Application query handler for retrieving a Balance Sheet report.
//
// Responsibilities:
// - receive the Balance Sheet query;
// - delegate report retrieval to AccountingReportReadRepository;
// - return the projected Balance Sheet report.
//
// Architecture:
// - implements the Foundation QueryHandler contract;
// - depends on the reporting read-side port;
// - resolves the repository through the Accounting application DI token;
// - does not depend on Prisma or infrastructure implementations;
// - does not access the Accounting Journal aggregate repository;
// - does not calculate account balances;
// - does not mutate accounting records.
//
// Account selection, balance calculations, currency grouping and final
// statement composition belong to the Balance Sheet projection service.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Accounting — Application
// -----------------------------------------------------------------------------

import { ACCOUNTING_TOKENS } from '../../accounting.tokens';

// -----------------------------------------------------------------------------
// Accounting — Reporting Contracts
// -----------------------------------------------------------------------------

import type { AccountingBalanceSheetQuery } from '../../reporting/contracts/accounting-report-queries';

import type AccountingBalanceSheetReport from '../../reporting/contracts/accounting-balance-sheet-response';

// -----------------------------------------------------------------------------
// Accounting — Reporting Port
// -----------------------------------------------------------------------------

import type { AccountingReportReadRepository } from '../../reporting/ports/accounting-report-read.repository';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetBalanceSheetHandler implements QueryHandler<
  AccountingBalanceSheetQuery,
  AccountingBalanceSheetReport
> {
  public constructor(
    @Inject(ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_REPORT_READ)
    private readonly accountingReportReadRepository: AccountingReportReadRepository,
  ) {}

  public async execute(
    query: AccountingBalanceSheetQuery,
  ): Promise<AccountingBalanceSheetReport> {
    return this.accountingReportReadRepository.getBalanceSheet(query);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetBalanceSheetHandler;
