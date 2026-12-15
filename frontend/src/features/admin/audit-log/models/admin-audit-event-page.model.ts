
import type { AdminAuditEvent } from './admin-audit-event.model';

/**
 * SisiMove — Admin Audit Event Page Model
 *
 * Represents a paginated collection of Audit Events.
 *
 * Responsibilities:
 * - Hold the current page of audit events.
 * - Represent the total number of matching records.
 * - Represent the current page number.
 * - Represent the configured page size.
 *
 * Pagination is controlled by the backend.
 */
export interface AdminAuditEventPage {
  /**
   * Audit Events returned for the current page.
   */
  readonly items: readonly AdminAuditEvent[];

  /**
   * Total number of matching events across all pages.
   */
  readonly total: number;

  /**
   * Current page number.
   */
  readonly page: number;

  /**
   * Maximum number of events requested per page.
   */
  readonly pageSize: number;
}
