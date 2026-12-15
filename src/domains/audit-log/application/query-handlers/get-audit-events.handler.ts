// -----------------------------------------------------------------------------
// SisiMove — Get Audit Events Query Handler
// -----------------------------------------------------------------------------
//
// Retrieves a filtered and paginated collection of Audit Events.
//
// Responsibilities:
//
// 1. Receive the Audit Events query.
// 2. Delegate retrieval to the Audit Log read repository.
// 3. Return the paginated result.
//
// The handler does NOT:
//
// - modify audit records;
// - create audit records;
// - delete audit records;
// - access Prisma directly;
// - perform source-specific persistence mapping.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

import { AUDIT_LOG_TOKENS } from '../audit-log.tokens';

import type { AuditLogReadRepository } from '../audit-log.tokens';

import type { AuditEventPage } from '../audit-log.tokens';

import { GetAuditEventsQuery } from '../queries/get-audit-events.query';

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

@Injectable()
export class GetAuditEventsHandler implements QueryHandler<
  GetAuditEventsQuery,
  AuditEventPage
> {
  public constructor(
    @Inject(AUDIT_LOG_TOKENS.REPOSITORY)
    private readonly repository: AuditLogReadRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(query: GetAuditEventsQuery): Promise<AuditEventPage> {
    return this.repository.findMany(query.filter);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetAuditEventsHandler;
