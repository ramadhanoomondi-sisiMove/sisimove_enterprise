
import type {
  AdminAuditEventCategory,
  AdminAuditEventSource,
} from './enums';

/**
 * SisiMove — Admin Audit Event Model
 *
 * Represents one normalized Audit Event returned by the
 * Admin Audit Log REST API.
 *
 * Responsibilities:
 * - Represent the public identity of an audit event.
 * - Represent its category and persistence source.
 * - Represent event name and occurrence timestamp.
 * - Represent optional actor and aggregate references.
 * - Represent event correlation and causation references.
 *
 * Security:
 * - Does not expose internal database IDs.
 * - Does not expose raw StoredEvent payloads.
 * - Does not expose unrestricted ownership metadata.
 * - Does not permit audit record mutation.
 */
export interface AdminAuditEvent {
  /**
   * Public identifier of the Audit Event.
   */
  readonly publicId: string;

  /**
   * Logical category assigned by the backend.
   */
  readonly category: AdminAuditEventCategory;

  /**
   * Persistence source of the Audit Event.
   */
  readonly source: AdminAuditEventSource;

  /**
   * Name identifying the recorded event.
   */
  readonly eventName: string;

  /**
   * ISO 8601 timestamp representing when the event occurred.
   */
  readonly occurredAt: string;

  /**
   * Public identity of the actor.
   *
   * Absent for events without an identified actor.
   */
  readonly actorPublicId?: string;

  /**
   * Identifier of the affected aggregate.
   */
  readonly aggregateId?: string;

  /**
   * Type of the affected aggregate.
   */
  readonly aggregateType?: string;

  /**
   * Identifier connecting related operations or events.
   */
  readonly correlationId?: string;

  /**
   * Identifier of the event that caused this event.
   */
  readonly causationId?: string;
}
