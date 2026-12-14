// -----------------------------------------------------------------------------
// sisiMove — List Platform Ownership Audit Events Handler
// -----------------------------------------------------------------------------
//
// Handles the ListPlatformOwnershipAuditEventsQuery.
//
// Responsibilities:
//
// - Retrieve the platform ownership aggregate.
// - Return all platform ownership audit events.
// - Preserve the aggregate's read-only collection contract.
// - Raise an exception when platform ownership has not been initialized.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

import { ListPlatformOwnershipAuditEventsQuery } from '../queries/list-platform-ownership-audit-events.query';

import { PlatformOwnerNotFoundException } from '../../domain/exceptions';

import type { PlatformOwnershipAuditEventEntity } from '../../domain/entities/platform-ownership-audit-event.entity';

import type { PlatformOwnershipRepository } from '../../domain/repositories/platform-ownership.repository';

import { PLATFORM_OWNERSHIP_TOKENS } from '../platform-ownership.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export default class ListPlatformOwnershipAuditEventsHandler implements QueryHandler<
  ListPlatformOwnershipAuditEventsQuery,
  readonly PlatformOwnershipAuditEventEntity[]
> {
  constructor(
    @Inject(PLATFORM_OWNERSHIP_TOKENS.REPOSITORY)
    private readonly platformOwnershipRepository: PlatformOwnershipRepository,
  ) {}

  // ---------------------------------------------------------------------------
  // Execute
  // ---------------------------------------------------------------------------

  public async execute(
    query: ListPlatformOwnershipAuditEventsQuery,
  ): Promise<readonly PlatformOwnershipAuditEventEntity[]> {
    void query;

    const aggregate = await this.platformOwnershipRepository.find();

    if (!aggregate) {
      throw new PlatformOwnerNotFoundException();
    }

    return aggregate.auditEvents;
  }
}
