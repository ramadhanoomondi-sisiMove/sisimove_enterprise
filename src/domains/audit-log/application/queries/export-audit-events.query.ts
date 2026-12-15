// -----------------------------------------------------------------------------
// SisiMove — Export Audit Events Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving Audit Events for export.
//
// The query specifies the filter, export format and maximum permitted
// number of records.
//
// Actual file generation and HTTP response handling belong to the
// presentation layer.
//
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

import type { AuditEventFilter } from '../../domain/value-objects/audit-event-filter.vo';

// -----------------------------------------------------------------------------
// Export Format
// -----------------------------------------------------------------------------

export type AuditEventExportFormat = 'CSV' | 'JSON';

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const DEFAULT_EXPORT_LIMIT = 10_000;

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

export class ExportAuditEventsQuery extends Query {
  public readonly maxRecords: number;

  public constructor(
    public readonly filter: AuditEventFilter,
    public readonly format: AuditEventExportFormat = 'CSV',
    maxRecords: number = DEFAULT_EXPORT_LIMIT,
  ) {
    super();

    if (!Number.isSafeInteger(maxRecords) || maxRecords < 1) {
      throw new Error(
        'Audit Event export limit must be a positive safe integer.',
      );
    }

    if (format !== 'CSV' && format !== 'JSON') {
      throw new Error('Unsupported Audit Event export format.');
    }

    this.maxRecords = maxRecords;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ExportAuditEventsQuery;
