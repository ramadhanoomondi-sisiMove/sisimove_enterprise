// -----------------------------------------------------------------------------
// SisiMove — Get Audit Events Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving a filtered and paginated collection
// of Audit Log events.
//
// The query does not access persistence directly.
// Repository access belongs to the query handler.
//
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

import type { AuditEventFilter } from '../../domain/value-objects/audit-event-filter.vo';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

export class GetAuditEventsQuery extends Query {
  public constructor(public readonly filter: AuditEventFilter) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetAuditEventsQuery;
