/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Log API Facade
 * -----------------------------------------------------------------------------
 *
 * Unified API facade for Admin Audit Log operations.
 *
 * Responsibilities:
 * - Expose a unified entry point for audit-log API operations.
 * - Delegate requests to focused API adapters.
 * - Keep feature consumers independent of individual API implementations.
 *
 * Non-responsibilities:
 * - HTTP implementation.
 * - Authentication/session management.
 * - Response mapping.
 * - Query caching.
 * - Audit-event creation or modification.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminAuditEvent,
  AdminAuditEventPage,
  AdminAuditEventExport,
  AdminAuditStatistics,
} from '../models';

import {
  getAdminAuditEvents,
} from './admin-audit-events.api';

import type {
  AdminAuditEventFilter,
} from './admin-audit-events.api';

import {
  getAdminAuditEventDetails,
} from './admin-audit-event-details.api';

import {
  getAdminAuditStatistics,
} from './admin-audit-statistics.api';

import type {
  AdminAuditStatisticsFilter,
} from './admin-audit-statistics.api';

import {
  exportAdminAuditEvents,
} from './admin-audit-export.api';

import type {
  AdminAuditEventExportOptions,
} from './admin-audit-export.api';


// =============================================================================
// API Facade
// =============================================================================

export class AdminAuditLogApiFacade {

  // ===========================================================================
  // Audit Events
  // ===========================================================================

  /**
   * Retrieve paginated audit events.
   */
  public getEvents(
    filter: AdminAuditEventFilter = {},
  ): Promise<AdminAuditEventPage> {
    return getAdminAuditEvents(filter);
  }


  // ===========================================================================
  // Audit Event Details
  // ===========================================================================

  /**
   * Retrieve an individual audit event.
   */
  public getEventDetails(
    auditEventPublicId: string,
  ): Promise<AdminAuditEvent> {
    return getAdminAuditEventDetails(auditEventPublicId);
  }


  // ===========================================================================
  // Audit Statistics
  // ===========================================================================

  /**
   * Retrieve audit-log statistics using optional filters.
   */
  public getStatistics(
    filter: AdminAuditStatisticsFilter = {},
  ): Promise<AdminAuditStatistics> {
    return getAdminAuditStatistics(filter);
  }


  // ===========================================================================
  // Audit Event Export
  // ===========================================================================

  /**
   * Export matching audit events.
   */
  public exportEvents(
    options: AdminAuditEventExportOptions = {},
  ): Promise<AdminAuditEventExport> {
    return exportAdminAuditEvents(options);
  }
}


// =============================================================================
// Shared Instance
// =============================================================================

export const adminAuditLogApi =
  new AdminAuditLogApiFacade();


// =============================================================================
// Default Export
// =============================================================================

export default adminAuditLogApi;