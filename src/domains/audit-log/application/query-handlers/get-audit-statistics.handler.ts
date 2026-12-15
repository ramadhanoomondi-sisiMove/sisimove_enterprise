// -----------------------------------------------------------------------------
// SisiMove — Get Audit Statistics Query Handler
// -----------------------------------------------------------------------------
//
// Retrieves Audit Log statistics.
//
// Responsibilities:
//
// 1. Receive the statistics query.
// 2. Delegate statistical aggregation to the repository.
// 3. Return the statistics result.
//
// Aggregation across persisted audit sources belongs to infrastructure.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

import { AUDIT_LOG_TOKENS } from '../audit-log.tokens';

import type { AuditLogReadRepository } from '../audit-log.tokens';

import type { AuditLogStatistics } from '../audit-log.tokens';

import { GetAuditStatisticsQuery } from '../queries/get-audit-statistics.query';

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

@Injectable()
export class GetAuditStatisticsHandler implements QueryHandler<
  GetAuditStatisticsQuery,
  AuditLogStatistics
> {
  public constructor(
    @Inject(AUDIT_LOG_TOKENS.REPOSITORY)
    private readonly repository: AuditLogReadRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: GetAuditStatisticsQuery,
  ): Promise<AuditLogStatistics> {
    return this.repository.getStatistics(query.filter);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetAuditStatisticsHandler;
