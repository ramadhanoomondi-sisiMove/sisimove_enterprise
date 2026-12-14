// -----------------------------------------------------------------------------
// sisiMove — List Platform Ownership Change Requests Handler
// -----------------------------------------------------------------------------
//
// Handles the ListPlatformOwnershipChangeRequestsQuery.
//
// Responsibilities:
//
// - Retrieve the platform ownership aggregate.
// - Return all ownership change requests.
// - Preserve the aggregate's read-only collection contract.
// - Raise an exception when platform ownership has not been initialized.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

import { ListPlatformOwnershipChangeRequestsQuery } from '../queries/list-platform-ownership-change-requests.query';

import { PlatformOwnerNotFoundException } from '../../domain/exceptions';

import type { PlatformOwnershipChangeRequestEntity } from '../../domain/entities/platform-ownership-change-request.entity';

import type { PlatformOwnershipRepository } from '../../domain/repositories/platform-ownership.repository';

import { PLATFORM_OWNERSHIP_TOKENS } from '../platform-ownership.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export default class ListPlatformOwnershipChangeRequestsHandler implements QueryHandler<
  ListPlatformOwnershipChangeRequestsQuery,
  readonly PlatformOwnershipChangeRequestEntity[]
> {
  constructor(
    @Inject(PLATFORM_OWNERSHIP_TOKENS.REPOSITORY)
    private readonly platformOwnershipRepository: PlatformOwnershipRepository,
  ) {}

  // ---------------------------------------------------------------------------
  // Execute
  // ---------------------------------------------------------------------------

  public async execute(
    query: ListPlatformOwnershipChangeRequestsQuery,
  ): Promise<readonly PlatformOwnershipChangeRequestEntity[]> {
    void query;

    const aggregate = await this.platformOwnershipRepository.find();

    if (!aggregate) {
      throw new PlatformOwnerNotFoundException();
    }

    return aggregate.changeRequests;
  }
}
