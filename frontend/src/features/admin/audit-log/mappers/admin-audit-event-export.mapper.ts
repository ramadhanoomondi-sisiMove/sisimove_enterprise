
import type { AdminAuditEventExport } from '../models/admin-audit-event-export.model';

import { AdminAuditEventMapper } from './admin-audit-event.mapper';

// =============================================================================
// Mapper
// =============================================================================

/**
 * SisiMove — Admin Audit Event Export Mapper
 *
 * Maps controlled Audit Event export responses.
 *
 * Responsibilities:
 * - Map exported Audit Events.
 * - Validate export totals.
 * - Validate exported record count.
 * - Validate truncation status.
 * - Ensure response metadata is internally consistent.
 *
 * This mapper does not initiate downloads or generate files.
 */
export class AdminAuditEventExportMapper {
  // ===========================================================================
  // Validation
  // ===========================================================================

  private static requireNonNegativeInteger(
    value: unknown,
    field: string,
  ): number {
    if (
      typeof value !== 'number' ||
      !Number.isSafeInteger(value) ||
      value < 0
    ) {
      throw new Error(
        `Invalid Audit Event export response: ${field} must be a non-negative integer.`,
      );
    }

    return value;
  }

  // ===========================================================================
  // API Response -> Model
  // ===========================================================================

  public static fromResponse(value: unknown): AdminAuditEventExport {
    if (
      typeof value !== 'object' ||
      value === null ||
      Array.isArray(value)
    ) {
      throw new Error('Invalid Audit Event export response: expected an object.');
    }

    const response = value as Record<string, unknown>;

    if (!Array.isArray(response.events)) {
      throw new Error('Invalid Audit Event export response: events must be an array.');
    }

    const total = this.requireNonNegativeInteger(
      response.total,
      'total',
    );

    const exported = this.requireNonNegativeInteger(
      response.exported,
      'exported',
    );

    if (typeof response.truncated !== 'boolean') {
      throw new Error(
        'Invalid Audit Event export response: truncated must be a boolean.',
      );
    }

    if (exported !== response.events.length) {
      throw new Error(
        'Invalid Audit Event export response: exported count does not match events length.',
      );
    }

    if (exported > total) {
      throw new Error(
        'Invalid Audit Event export response: exported count cannot exceed total.',
      );
    }

    if (response.truncated && exported >= total) {
      throw new Error(
        'Invalid Audit Event export response: truncated export must have additional matching records.',
      );
    }

    return {
      events: AdminAuditEventMapper.fromResponses(response.events),
      total,
      exported,
      truncated: response.truncated,
    };
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AdminAuditEventExportMapper;
