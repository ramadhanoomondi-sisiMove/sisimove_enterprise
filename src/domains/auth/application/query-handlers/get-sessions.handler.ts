// -----------------------------------------------------------------------------
// Session — Get Sessions Query Handler
// -----------------------------------------------------------------------------
//
// Application query handler for retrieving Session aggregates.
//
// Supported query modes:
//
// 1. Platform-wide retrieval:
//      GetSessionsQuery({})
//      SessionRepository.findAll()
//
// 2. Identity-scoped retrieval:
//      GetSessionsQuery({ identityPublicId })
//      SessionRepository.findByIdentityPublicId()
//
// Responsibilities:
//
// - resolve Session aggregates through SessionRepository;
// - support platform-wide retrieval;
// - support Identity-scoped retrieval;
// - return complete rehydrated Session aggregates.
//
// The handler does NOT:
//
// - mutate SessionEntity;
// - refresh or rotate Sessions;
// - revoke Sessions;
// - expire Sessions;
// - record domain events;
// - persist aggregates;
// - access Prisma directly;
// - perform authorization;
// - communicate with external systems.
//
// Authorization belongs to the presentation/security boundary.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { AUTH_TOKENS } from '../auth.tokens';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

import type { GetSessionsQuery } from '../queries/get-sessions.query';

// -----------------------------------------------------------------------------
// Aggregate
// -----------------------------------------------------------------------------

import type { SessionAggregate } from '../../domain/aggregates/session.aggregate';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type { SessionRepository } from '../../domain/repositories/session.repository';

// -----------------------------------------------------------------------------
// Exceptions
// -----------------------------------------------------------------------------

import { SessionException } from '../../domain/exceptions/session.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetSessionsHandler implements QueryHandler<
  GetSessionsQuery,
  SessionAggregate[]
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(AUTH_TOKENS.REPOSITORIES.SESSION)
    private readonly sessionRepository: SessionRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  /**
   * Executes the GetSessionsQuery.
   *
   * When identityPublicId is supplied, retrieves Sessions belonging
   * to that Identity.
   *
   * When identityPublicId is omitted, retrieves all platform Sessions.
   */
  public async execute(query: GetSessionsQuery): Promise<SessionAggregate[]> {
    // -------------------------------------------------------------------------
    // 1. Query guard
    // -------------------------------------------------------------------------

    if (query === undefined) {
      throw new SessionException('Session query is required.');
    }

    // -------------------------------------------------------------------------
    // 2. Identity-scoped retrieval
    // -------------------------------------------------------------------------

    if (query.identityPublicId !== undefined) {
      return this.sessionRepository.findByIdentityPublicId(
        query.identityPublicId,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Platform-wide retrieval
    // -------------------------------------------------------------------------

    return this.sessionRepository.findAll();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetSessionsHandler;
