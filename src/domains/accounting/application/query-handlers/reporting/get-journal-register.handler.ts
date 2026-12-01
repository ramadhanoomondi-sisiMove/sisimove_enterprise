// -----------------------------------------------------------------------------
// Accounting — Get Journal Register Handler
// -----------------------------------------------------------------------------
//
// Application query handler for retrieving a Journal Register report.
//
// Responsibilities:
// - receive the Journal Register query;
// - delegate report retrieval to AccountingReportReadRepository;
// - return the projected Journal Register report.
//
// Architecture:
// - implements the Foundation QueryHandler contract;
// - depends on the reporting read-side port;
// - resolves the repository through the Accounting application DI token;
// - does not depend on Prisma or infrastructure implementations;
// - does not access the Accounting Journal aggregate repository;
// - does not calculate journal totals;
// - does not mutate accounting records.
//
// Journal retrieval, journal totals, pagination metadata and final report
// composition belong to the Journal Register projection service and
// reporting repository.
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

import type { AccountingJournalRegisterQuery } from '../../reporting/contracts/accounting-report-queries';

import type AccountingJournalRegisterReport from '../../reporting/contracts/accounting-journal-register-response';

// -----------------------------------------------------------------------------
// Accounting — Reporting Port
// -----------------------------------------------------------------------------

import type { AccountingReportReadRepository } from '../../reporting/ports/accounting-report-read.repository';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetJournalRegisterHandler implements QueryHandler<
  AccountingJournalRegisterQuery,
  AccountingJournalRegisterReport
> {
  public constructor(
    @Inject(ACCOUNTING_TOKENS.REPOSITORIES.ACCOUNTING_REPORT_READ)
    private readonly accountingReportReadRepository: AccountingReportReadRepository,
  ) {}

  public async execute(
    query: AccountingJournalRegisterQuery,
  ): Promise<AccountingJournalRegisterReport> {
    return this.accountingReportReadRepository.getJournalRegister(query);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetJournalRegisterHandler;
