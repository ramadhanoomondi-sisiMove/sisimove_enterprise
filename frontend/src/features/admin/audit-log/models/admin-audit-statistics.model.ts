
import type {
  AdminAuditEventCategory,
  AdminAuditEventSource,
} from './enums';

/**
 * SisiMove — Admin Audit Statistics Model
 *
 * Represents aggregated Audit Log statistics returned
 * by the backend.
 *
 * Responsibilities:
 * - Represent total recorded events.
 * - Represent event distribution by category.
 * - Represent event distribution by source.
 * - Represent events recorded today.
 * - Represent the latest matching event timestamp.
 *
 * Statistics are calculated by the backend.
 */
export interface AdminAuditStatistics {
  /**
   * Total number of matching audit events.
   */
  readonly totalEvents: number;

  /**
   * Number of events grouped by category.
   */
  readonly eventsByCategory: Readonly<
    Record<AdminAuditEventCategory, number>
  >;

  /**
   * Number of events grouped by persistence source.
   */
  readonly eventsBySource: Readonly<
    Record<AdminAuditEventSource, number>
  >;

  /**
   * Number of matching events recorded today.
   */
  readonly eventsToday: number;

  /**
   * ISO 8601 timestamp of the latest matching event.
   *
   * Absent when no matching event exists.
   */
  readonly latestEventAt?: string;
}
