// -----------------------------------------------------------------------------
// SisiMove — Get Legal Consent Acceptances By Identity ID Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the legal consent acceptance history
// associated with an Identity.
//
// The identity identifier represents Identity.id, the internal database
// identifier used by LegalConsentAcceptance.identityId.
//
// The query does NOT:
//
// - modify legal consent records;
// - access Prisma directly;
// - perform authorization;
// - assign Identity roles.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

// -----------------------------------------------------------------------------
// Domain Value Objects
// -----------------------------------------------------------------------------

import type { LegalConsentIdentityId } from '../../domain/value-objects';

// =============================================================================
// Query
// =============================================================================

export class GetLegalConsentAcceptancesByIdentityIdQuery extends Query {
  public constructor(public readonly identityId: LegalConsentIdentityId) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetLegalConsentAcceptancesByIdentityIdQuery;
