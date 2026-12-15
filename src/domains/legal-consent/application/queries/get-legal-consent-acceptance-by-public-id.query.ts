// -----------------------------------------------------------------------------
// SisiMove — Get Legal Consent Acceptance By Public ID Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving a Legal Consent Acceptance by its
// public identifier.
//
// The query does NOT:
//
// - modify legal consent records;
// - access Prisma directly;
// - perform authorization;
// - expose internal persistence operations.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

// -----------------------------------------------------------------------------
// Domain Value Objects
// -----------------------------------------------------------------------------

import type { LegalConsentPublicId } from '../../domain/value-objects';

// =============================================================================
// Query
// =============================================================================

export class GetLegalConsentAcceptanceByPublicIdQuery extends Query {
  public constructor(public readonly publicId: LegalConsentPublicId) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetLegalConsentAcceptanceByPublicIdQuery;
