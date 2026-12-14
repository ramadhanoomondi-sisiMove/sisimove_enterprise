// -----------------------------------------------------------------------------
// sisiMove — Verify Platform Owner Handler
// -----------------------------------------------------------------------------
//
// Handles the VerifyPlatformOwnerQuery.
//
// Responsibilities:
//
// - Retrieve the platform ownership aggregate.
// - Verify whether an identity is the designated platform owner.
// - Return a boolean verification result.
// - Raise an exception when platform ownership has not been initialized.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

import { VerifyPlatformOwnerQuery } from '../queries/verify-platform-owner.query';

import { PlatformOwnerNotFoundException } from '../../domain/exceptions';

import type { PlatformOwnershipRepository } from '../../domain/repositories/platform-ownership.repository';

import { PLATFORM_OWNERSHIP_TOKENS } from '../platform-ownership.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export default class VerifyPlatformOwnerHandler implements QueryHandler<
  VerifyPlatformOwnerQuery,
  boolean
> {
  constructor(
    @Inject(PLATFORM_OWNERSHIP_TOKENS.REPOSITORY)
    private readonly platformOwnershipRepository: PlatformOwnershipRepository,
  ) {}

  // ---------------------------------------------------------------------------
  // Execute
  // ---------------------------------------------------------------------------

  public async execute(query: VerifyPlatformOwnerQuery): Promise<boolean> {
    const aggregate = await this.platformOwnershipRepository.find();

    if (!aggregate) {
      throw new PlatformOwnerNotFoundException();
    }

    return aggregate.isOwner(query.identityPublicId);
  }
}
