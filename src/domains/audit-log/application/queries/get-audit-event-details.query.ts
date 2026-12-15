// -----------------------------------------------------------------------------
// SisiMove — Get Audit Event Details Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving one Audit Event by its public identity.
//
// The query does not access persistence directly.
// Repository access belongs to the query handler.
//
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

import type { AuditEventPublicId } from '../../domain/value-objects/audit-event-public-id.vo';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

export class GetAuditEventDetailsQuery extends Query {
  public constructor(public readonly publicId: AuditEventPublicId) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetAuditEventDetailsQuery;
