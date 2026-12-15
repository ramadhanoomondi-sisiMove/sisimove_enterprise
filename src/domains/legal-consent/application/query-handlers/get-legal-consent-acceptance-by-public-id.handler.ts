// -----------------------------------------------------------------------------
// SisiMove — Get Legal Consent Acceptance By Public ID Handler
// -----------------------------------------------------------------------------
//
// Retrieves a Legal Consent Acceptance using its public identifier.
//
// Responsibilities:
//
// - receive the query;
// - request the matching acceptance from the repository;
// - return the matching entity or null.
//
// The handler does NOT:
//
// - modify acceptance records;
// - access Prisma directly;
// - perform authorization;
// - expose persistence implementation details.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation — Application
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Legal Consent — Application
// -----------------------------------------------------------------------------

import { LEGAL_CONSENT_TOKENS } from '../legal-consent.tokens';

import type { LegalConsentRepository } from '../legal-consent.tokens';

import type { GetLegalConsentAcceptanceByPublicIdQuery } from '../queries/get-legal-consent-acceptance-by-public-id.query';

// -----------------------------------------------------------------------------
// Legal Consent — Domain
// -----------------------------------------------------------------------------

import { LegalConsentAcceptanceEntity } from '../../domain/entities/legal-consent-acceptance.entity';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetLegalConsentAcceptanceByPublicIdHandler implements QueryHandler<
  GetLegalConsentAcceptanceByPublicIdQuery,
  LegalConsentAcceptanceEntity | null
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(LEGAL_CONSENT_TOKENS.REPOSITORIES.LEGAL_CONSENT)
    private readonly legalConsentRepository: LegalConsentRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: GetLegalConsentAcceptanceByPublicIdQuery,
  ): Promise<LegalConsentAcceptanceEntity | null> {
    return this.legalConsentRepository.findByPublicId(query.publicId);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetLegalConsentAcceptanceByPublicIdHandler;
