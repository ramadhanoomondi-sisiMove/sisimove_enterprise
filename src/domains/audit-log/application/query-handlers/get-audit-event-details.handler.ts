// -----------------------------------------------------------------------------
// SisiMove — Get Audit Event Details Query Handler
// -----------------------------------------------------------------------------
//
// Retrieves one Audit Event using its public identity.
//
// Responsibilities:
//
// 1. Receive the Audit Event details query.
// 2. Retrieve the matching event from the repository.
// 3. Ensure the requested event exists.
// 4. Return the event.
//
// The handler performs no audit record mutation.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

import { AUDIT_LOG_TOKENS } from '../audit-log.tokens';

import type { AuditLogReadRepository } from '../audit-log.tokens';

import { GetAuditEventDetailsQuery } from '../queries/get-audit-event-details.query';

import { AuditEventNotFoundException } from '../../domain/exceptions/audit-event-not-found.exception';

import { AuditEventEntity } from '../../domain/entities/audit-event.entity';

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

@Injectable()
export class GetAuditEventDetailsHandler implements QueryHandler<
  GetAuditEventDetailsQuery,
  AuditEventEntity
> {
  public constructor(
    @Inject(AUDIT_LOG_TOKENS.REPOSITORY)
    private readonly repository: AuditLogReadRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: GetAuditEventDetailsQuery,
  ): Promise<AuditEventEntity> {
    const event = await this.repository.findByPublicId(query.publicId);

    if (event === null) {
      throw new AuditEventNotFoundException();
    }

    return event;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetAuditEventDetailsHandler;
