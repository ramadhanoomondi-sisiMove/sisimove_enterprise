// -----------------------------------------------------------------------------
// SisiMove — Get Audit Statistics Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving Audit Log statistics.
//
// Statistics may be filtered using the supplied Audit Event filter.
// The query does not access persistence directly.
//
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

import type { AuditEventFilter } from '../../domain/value-objects/audit-event-filter.vo';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

export class GetAuditStatisticsQuery extends Query {
  public constructor(public readonly filter: AuditEventFilter) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetAuditStatisticsQuery;
