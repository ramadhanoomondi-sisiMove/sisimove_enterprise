// -----------------------------------------------------------------------------
// Accounting — Get Income Statement Handler
// -----------------------------------------------------------------------------
//
// Application query handler for retrieving an Income Statement report.
//
// Responsibilities:
// - receive the Income Statement query;
// - delegate report retrieval to AccountingReportReadRepository;
// - return the projected Income Statement report.
//
// Architecture:
// - implements the Foundation QueryHandler contract;
// - depends on the reporting read-side port;
// - resolves the repository through the Accounting application DI token;
// - does not depend on Prisma or infrastructure implementations;
// - does not access the Accounting Journal aggregate repository;
// - does not calculate revenue or expense totals;
// - does not mutate accounting records.
//
// Revenue and expense calculations, currency grouping and final statement
// composition belong to the Income Statement projection service.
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

import type { AccountingIncomeStatementQuery } from '../../reporting/contracts/accounting-report-queries';

import type AccountingIncomeStatementReport from '../../reporting/contracts/accounting-income-statement-response';

// -----------------------------------------------------------------------------
// Accounting — Reporting Port
// -----------------------------------------------------------------------------

import type { AccountingReportReadRepository } from '../../reporting/ports/accounting-report-read.repository';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetIncomeStatementHandler implements QueryHandler<
  AccountingIncomeStatementQuery,
  AccountingIncomeStatementReport
> {
  public constructor(
    @Inject(ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_REPORT_READ)
    private readonly accountingReportReadRepository: AccountingReportReadRepository,
  ) {}

  public async execute(
    query: AccountingIncomeStatementQuery,
  ): Promise<AccountingIncomeStatementReport> {
    return this.accountingReportReadRepository.getIncomeStatement(query);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetIncomeStatementHandler;
