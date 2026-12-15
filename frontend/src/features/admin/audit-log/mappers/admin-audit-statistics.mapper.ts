
import {
  AdminAuditEventCategory,
  AdminAuditEventSource,
} from '../models/enums';

import type { AdminAuditStatistics } from '../models/admin-audit-statistics.model';

// =============================================================================
// Mapper
// =============================================================================

/**
 * SisiMove — Admin Audit Statistics Mapper
 *
 * Maps Audit Log statistics API responses.
 *
 * Responsibilities:
 * - Validate aggregate statistics.
 * - Normalize category counts.
 * - Normalize source counts.
 * - Validate the latest event timestamp.
 *
 * Missing category or source counts default to zero.
 */
export class AdminAuditStatisticsMapper {
  // ===========================================================================
  // Validation
  // ===========================================================================

  private static requireCount(
    value: unknown,
    field: string,
  ): number {
    if (
      typeof value !== 'number' ||
      !Number.isSafeInteger(value) ||
      value < 0
    ) {
      throw new Error(
        `Invalid Audit Statistics response: ${field} must be a non-negative integer.`,
      );
    }

    return value;
  }

  private static readCount(
    source: Record<string, unknown>,
    key: string,
    field: string,
  ): number {
    const value = source[key];

    return value === undefined || value === null
      ? 0
      : this.requireCount(value, field);
  }

  private static requireTimestamp(value: unknown): string {
    if (
      typeof value !== 'string' ||
      value.trim().length === 0 ||
      !Number.isFinite(Date.parse(value))
    ) {
      throw new Error(
        'Invalid Audit Statistics response: latestEventAt must be a valid timestamp.',
      );
    }

    return value.trim();
  }

  // ===========================================================================
  // API Response -> Model
  // ===========================================================================

  public static fromResponse(value: unknown): AdminAuditStatistics {
    if (
      typeof value !== 'object' ||
      value === null ||
      Array.isArray(value)
    ) {
      throw new Error('Invalid Audit Statistics response: expected an object.');
    }

    const response = value as Record<string, unknown>;

    const rawCategories = response.eventsByCategory;
    const rawSources = response.eventsBySource;

    if (
      typeof rawCategories !== 'object' ||
      rawCategories === null ||
      Array.isArray(rawCategories)
    ) {
      throw new Error(
        'Invalid Audit Statistics response: eventsByCategory must be an object.',
      );
    }

    if (
      typeof rawSources !== 'object' ||
      rawSources === null ||
      Array.isArray(rawSources)
    ) {
      throw new Error(
        'Invalid Audit Statistics response: eventsBySource must be an object.',
      );
    }

    const categories = rawCategories as Record<string, unknown>;
    const sources = rawSources as Record<string, unknown>;

    const latestEventAt =
      response.latestEventAt === undefined ||
      response.latestEventAt === null
        ? undefined
        : this.requireTimestamp(response.latestEventAt);

    return {
      totalEvents: this.requireCount(
        response.totalEvents,
        'totalEvents',
      ),

      eventsByCategory: {
        [AdminAuditEventCategory.DOMAIN]: this.readCount(
          categories,
          AdminAuditEventCategory.DOMAIN,
          'eventsByCategory.DOMAIN',
        ),

        [AdminAuditEventCategory.INTEGRATION]: this.readCount(
          categories,
          AdminAuditEventCategory.INTEGRATION,
          'eventsByCategory.INTEGRATION',
        ),

        [AdminAuditEventCategory.SECURITY]: this.readCount(
          categories,
          AdminAuditEventCategory.SECURITY,
          'eventsByCategory.SECURITY',
        ),

        [AdminAuditEventCategory.PLATFORM_OWNERSHIP]: this.readCount(
          categories,
          AdminAuditEventCategory.PLATFORM_OWNERSHIP,
          'eventsByCategory.PLATFORM_OWNERSHIP',
        ),
      },

      eventsBySource: {
        [AdminAuditEventSource.STORED_EVENT]: this.readCount(
          sources,
          AdminAuditEventSource.STORED_EVENT,
          'eventsBySource.STORED_EVENT',
        ),

        [AdminAuditEventSource.PLATFORM_OWNERSHIP]: this.readCount(
          sources,
          AdminAuditEventSource.PLATFORM_OWNERSHIP,
          'eventsBySource.PLATFORM_OWNERSHIP',
        ),
      },

      eventsToday: this.requireCount(
        response.eventsToday,
        'eventsToday',
      ),

      ...(latestEventAt !== undefined ? { latestEventAt } : {}),
    };
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AdminAuditStatisticsMapper;
