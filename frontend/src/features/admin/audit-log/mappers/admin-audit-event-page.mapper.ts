
import type { AdminAuditEventPage } from '../models/admin-audit-event-page.model';

import { AdminAuditEventMapper } from './admin-audit-event.mapper';

// =============================================================================
// Mapper
// =============================================================================

/**
 * SisiMove — Admin Audit Event Page Mapper
 *
 * Maps paginated Audit Event API responses.
 *
 * Responsibilities:
 * - Validate pagination metadata.
 * - Map each returned Audit Event.
 * - Preserve backend pagination values.
 */
export class AdminAuditEventPageMapper {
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
        `Invalid Audit Event page response: ${field} must be a non-negative integer.`,
      );
    }

    return value;
  }

  private static requirePositiveInteger(
    value: unknown,
    field: string,
  ): number {
    const result = this.requireNonNegativeInteger(value, field);

    if (result < 1) {
      throw new Error(
        `Invalid Audit Event page response: ${field} must be greater than zero.`,
      );
    }

    return result;
  }

  // ===========================================================================
  // API Response -> Model
  // ===========================================================================

  public static fromResponse(value: unknown): AdminAuditEventPage {
    if (
      typeof value !== 'object' ||
      value === null ||
      Array.isArray(value)
    ) {
      throw new Error('Invalid Audit Event page response: expected an object.');
    }

    const response = value as Record<string, unknown>;

    if (!Array.isArray(response.items)) {
      throw new Error('Invalid Audit Event page response: items must be an array.');
    }

    const page = this.requirePositiveInteger(response.page, 'page');

    const pageSize = this.requirePositiveInteger(
      response.pageSize,
      'pageSize',
    );

    const total = this.requireNonNegativeInteger(
      response.total,
      'total',
    );

    return {
      items: AdminAuditEventMapper.fromResponses(response.items),
      total,
      page,
      pageSize,
    };
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AdminAuditEventPageMapper;
