// -----------------------------------------------------------------------------
// Accounting — Get General Ledger Handler
// -----------------------------------------------------------------------------
//
// Application query handler for retrieving a General Ledger report.
//
// Responsibilities:
// - receive the General Ledger query;
// - delegate report retrieval to AccountingReportReadRepository;
// - return the projected General Ledger report.
//
// Architecture:
// - implements the Foundation QueryHandler contract;
// - depends on the reporting read-side port;
// - resolves the repository through the Accounting application DI token;
// - does not depend on Prisma or infrastructure implementations;
// - does not access the Accounting Journal aggregate repository;
// - does not calculate running balances;
// - does not mutate accounting records.
//
// Transaction retrieval, running balance calculations, currency grouping and
// final report composition belong to the General Ledger projection service.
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

import type { AccountingGeneralLedgerQuery } from '../../reporting/contracts/accounting-report-queries';

import type AccountingGeneralLedgerReport from '../../reporting/contracts/accounting-general-ledger-response';

// -----------------------------------------------------------------------------
// Accounting — Reporting Port
// -----------------------------------------------------------------------------

import type { AccountingReportReadRepository } from '../../reporting/ports/accounting-report-read.repository';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetGeneralLedgerHandler implements QueryHandler<
  AccountingGeneralLedgerQuery,
  AccountingGeneralLedgerReport
> {
  public constructor(
    @Inject(ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_REPORT_READ)
    private readonly accountingReportReadRepository: AccountingReportReadRepository,
  ) {}

  public async execute(
    query: AccountingGeneralLedgerQuery,
  ): Promise<AccountingGeneralLedgerReport> {
    return this.accountingReportReadRepository.getGeneralLedger(query);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetGeneralLedgerHandler;
