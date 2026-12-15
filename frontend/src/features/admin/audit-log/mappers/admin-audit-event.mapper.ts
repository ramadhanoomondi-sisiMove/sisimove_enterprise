
import {
  AdminAuditEventCategory,
  AdminAuditEventSource,
} from '../models/enums';

import type { AdminAuditEvent } from '../models/admin-audit-event.model';

// =============================================================================
// Mapper
// =============================================================================

/**
 * SisiMove — Admin Audit Event Mapper
 *
 * Maps API audit event responses into normalized frontend models.
 *
 * Responsibilities:
 * - Validate required event fields.
 * - Normalize category and source values.
 * - Normalize optional references.
 * - Validate ISO-compatible timestamps.
 * - Prevent unsupported properties from entering the model.
 */
export class AdminAuditEventMapper {
  // ===========================================================================
  // Primitive Validation
  // ===========================================================================

  private static requireString(
    value: unknown,
    field: string,
  ): string {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new Error(`Invalid Audit Event response: ${field} is required.`);
    }

    return value.trim();
  }

  private static optionalString(
    value: unknown,
    field: string,
  ): string | undefined {
    if (value === undefined || value === null) {
      return undefined;
    }

    if (typeof value !== 'string') {
      throw new Error(`Invalid Audit Event response: ${field} must be a string.`);
    }

    const normalized = value.trim();

    return normalized.length > 0 ? normalized : undefined;
  }

  private static requireCategory(
    value: unknown,
  ): AdminAuditEventCategory {
    if (
      typeof value !== 'string' ||
      !Object.values(AdminAuditEventCategory).includes(
        value as AdminAuditEventCategory,
      )
    ) {
      throw new Error('Invalid Audit Event response: unsupported category.');
    }

    return value as AdminAuditEventCategory;
  }

  private static requireSource(
    value: unknown,
  ): AdminAuditEventSource {
    if (
      typeof value !== 'string' ||
      !Object.values(AdminAuditEventSource).includes(
        value as AdminAuditEventSource,
      )
    ) {
      throw new Error('Invalid Audit Event response: unsupported source.');
    }

    return value as AdminAuditEventSource;
  }

  private static requireTimestamp(value: unknown): string {
    const timestamp = this.requireString(value, 'occurredAt');

    if (!Number.isFinite(Date.parse(timestamp))) {
      throw new Error('Invalid Audit Event response: occurredAt must be a valid timestamp.');
    }

    return timestamp;
  }

  // ===========================================================================
  // API Response -> Model
  // ===========================================================================

  /**
   * Maps one API response into an AdminAuditEvent.
   */
  public static fromResponse(value: unknown): AdminAuditEvent {
    if (
      typeof value !== 'object' ||
      value === null ||
      Array.isArray(value)
    ) {
      throw new Error('Invalid Audit Event response: expected an object.');
    }

    const response = value as Record<string, unknown>;

    const actorPublicId = this.optionalString(
      response.actorPublicId,
      'actorPublicId',
    );

    const aggregateId = this.optionalString(
      response.aggregateId,
      'aggregateId',
    );

    const aggregateType = this.optionalString(
      response.aggregateType,
      'aggregateType',
    );

    const correlationId = this.optionalString(
      response.correlationId,
      'correlationId',
    );

    const causationId = this.optionalString(
      response.causationId,
      'causationId',
    );

    return {
      publicId: this.requireString(response.publicId, 'publicId'),
      category: this.requireCategory(response.category),
      source: this.requireSource(response.source),
      eventName: this.requireString(response.eventName, 'eventName'),
      occurredAt: this.requireTimestamp(response.occurredAt),

      ...(actorPublicId !== undefined ? { actorPublicId } : {}),
      ...(aggregateId !== undefined ? { aggregateId } : {}),
      ...(aggregateType !== undefined ? { aggregateType } : {}),
      ...(correlationId !== undefined ? { correlationId } : {}),
      ...(causationId !== undefined ? { causationId } : {}),
    };
  }

  // ===========================================================================
  // Collection -> Models
  // ===========================================================================

  public static fromResponses(
    values: readonly unknown[],
  ): AdminAuditEvent[] {
    return values.map((value) => this.fromResponse(value));
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AdminAuditEventMapper;
