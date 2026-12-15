// -----------------------------------------------------------------------------
// SisiMove — Get Legal Consent Acceptances By Identity ID Handler
// -----------------------------------------------------------------------------
//
// Retrieves the legal consent acceptance history associated with an Identity.
//
// Responsibilities:
//
// - receive the query;
// - request acceptance history from the repository;
// - return the matching acceptance entities.
//
// Results should be ordered by acceptedAt descending in the repository.
//
// The handler does NOT:
//
// - modify acceptance records;
// - access Prisma directly;
// - assign Identity roles;
// - perform authorization.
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

import type { GetLegalConsentAcceptancesByIdentityIdQuery } from '../queries/get-legal-consent-acceptances-by-identity-id.query';

// -----------------------------------------------------------------------------
// Legal Consent — Domain
// -----------------------------------------------------------------------------

import { LegalConsentAcceptanceEntity } from '../../domain/entities/legal-consent-acceptance.entity';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetLegalConsentAcceptancesByIdentityIdHandler implements QueryHandler<
  GetLegalConsentAcceptancesByIdentityIdQuery,
  LegalConsentAcceptanceEntity[]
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
    query: GetLegalConsentAcceptancesByIdentityIdQuery,
  ): Promise<LegalConsentAcceptanceEntity[]> {
    return this.legalConsentRepository.findByIdentityId(query.identityId);
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetLegalConsentAcceptancesByIdentityIdHandler;
