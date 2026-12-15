
import type { AdminAuditEvent } from './admin-audit-event.model';
import type { AdminAuditEventExportFormat } from './enums';

/**
 * SisiMove — Admin Audit Event Export Model
 *
 * Represents the result of a controlled Audit Event export.
 *
 * Responsibilities:
 * - Represent exported Audit Events.
 * - Represent the total number of matching records.
 * - Represent the number of records actually exported.
 * - Indicate whether the result was truncated.
 *
 * Security:
 * - Export is read-only.
 * - Export limits are enforced by the backend.
 * - No raw persistence payloads are exposed.
 */
export interface AdminAuditEventExport {
  /**
   * Events included in the export response.
   */
  readonly events: readonly AdminAuditEvent[];

  /**
   * Total number of matching records.
   */
  readonly total: number;

  /**
   * Number of records included in this export.
   */
  readonly exported: number;

  /**
   * Indicates whether additional matching records were omitted.
   */
  readonly truncated: boolean;
}

/**
 * Export request configuration.
 *
 * This describes the intended frontend export configuration.
 * The current backend controller hardcodes CSV and does not
 * yet accept a format parameter from the REST DTO.
 */
export interface AdminAuditEventExportRequest {
  readonly format: AdminAuditEventExportFormat;

  readonly limit: number;
}
