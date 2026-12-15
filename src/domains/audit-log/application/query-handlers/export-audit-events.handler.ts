
// -----------------------------------------------------------------------------
// SisiMove — Export Audit Events Query Handler
// -----------------------------------------------------------------------------
//
// Retrieves Audit Events for export.
//
// Responsibilities:
//
// 1. Receive the export query.
// 2. Request the matching records from the repository.
// 3. Enforce the maximum export record limit.
// 4. Return the records for presentation-layer export generation.
//
// The handler does NOT:
//
// - modify audit records;
// - delete audit records;
// - generate HTTP responses;
// - write export files;
// - access Prisma directly.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

import { AUDIT_LOG_TOKENS } from '../audit-log.tokens';

import type { AuditLogReadRepository } from '../audit-log.tokens';

import type { AuditEventExportResult } from '../audit-log.tokens';

import { ExportAuditEventsQuery } from '../queries/export-audit-events.query';

import { AuditEventExportLimitExceededException } from '../../domain/exceptions/audit-event-export-limit-exceeded.exception';

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

@Injectable()
export class ExportAuditEventsHandler implements QueryHandler<
  ExportAuditEventsQuery,
  AuditEventExportResult
> {
  public constructor(
    @Inject(AUDIT_LOG_TOKENS.REPOSITORY)
    private readonly repository: AuditLogReadRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: ExportAuditEventsQuery,
  ): Promise<AuditEventExportResult> {
    // -------------------------------------------------------------------------
    // 1. Retrieve records and total matching count
    // -------------------------------------------------------------------------

    const result = await this.repository.findForExport(
      query.filter,
      query.maxRecords,
    );

    // -------------------------------------------------------------------------
    // 2. Enforce export limit
    // -------------------------------------------------------------------------

    if (
      result.total > query.maxRecords ||
      result.events.length > query.maxRecords
    ) {
      throw new AuditEventExportLimitExceededException(
        `Audit Event export exceeds the maximum permitted limit of ${query.maxRecords} records.`,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Return records for presentation-layer export generation
    // -------------------------------------------------------------------------

    return result;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ExportAuditEventsHandler;
