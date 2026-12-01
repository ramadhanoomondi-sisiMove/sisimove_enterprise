// -----------------------------------------------------------------------------
// Accounting — Get Trial Balance Handler
// -----------------------------------------------------------------------------
//
// Application query handler for retrieving a Trial Balance report.
//
// Responsibilities:
// - receive the Trial Balance query;
// - delegate report retrieval to AccountingReportReadRepository;
// - return the projected Trial Balance report.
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
// Account balance calculations, currency grouping and final report
// composition belong to the Trial Balance projection service.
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

import type { AccountingTrialBalanceQuery } from '../../reporting/contracts/accounting-report-queries';

import type AccountingTrialBalanceReport from '../../reporting/contracts/accounting-trial-balance-response';

// -----------------------------------------------------------------------------
// Accounting — Reporting Port
// -----------------------------------------------------------------------------

import type { AccountingReportReadRepository } from '../../reporting/ports/accounting-report-read.repository';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetTrialBalanceHandler implements QueryHandler<
  AccountingTrialBalanceQuery,
  AccountingTrialBalanceReport
> {
  public constructor(
    @Inject(ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_REPORT_READ)
    private readonly accountingReportReadRepository: AccountingReportReadRepository,
  ) {}

  public async execute(
    query: AccountingTrialBalanceQuery,
  ): Promise<AccountingTrialBalanceReport> {
    return this.accountingReportReadRepository.getTrialBalance(query);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetTrialBalanceHandler;
