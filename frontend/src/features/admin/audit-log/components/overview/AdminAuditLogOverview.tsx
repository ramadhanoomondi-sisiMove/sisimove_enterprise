
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Log Overview
 * -----------------------------------------------------------------------------
 *
 * Composes the Audit Log overview interface.
 *
 * Responsibilities:
 * - Display the Audit Log overview heading.
 * - Display audit statistics.
 * - Display recent audit events.
 * - Display the Audit Log access notice.
 * - Delegate event selection and page-level actions to the parent.
 * - Support navigation to the complete Audit Log events directory.
 *
 * Design principles:
 * - Composition component.
 * - No API requests.
 * - No internal state.
 * - No direct permission management.
 * - Uses existing Audit Log components.
 *
 * -------------------------------------------------------------------------- */

import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

import type {
  AdminAuditEvent,
  AdminAuditStatistics,
} from '../../models';

import {
  AdminAuditLogAccessNotice,
} from '../security/AdminAuditLogAccessNotice';

import {
  AdminAuditLogOverviewHeader,
} from './AdminAuditLogOverviewHeader';

import {
  AdminAuditLogSummaryCards,
} from './AdminAuditLogSummaryCards';

import {
  AdminAuditLogRecentEvents,
} from './AdminAuditLogRecentEvents';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditLogOverviewProps {
  /**
   * Audit statistics returned by the statistics endpoint.
   */
  statistics: AdminAuditStatistics;

  /**
   * Recent audit events returned by the events endpoint.
   */
  recentEvents: readonly AdminAuditEvent[];

  /**
   * Indicates whether statistics are loading.
   */
  isStatisticsLoading?: boolean;

  /**
   * Indicates whether recent events are loading.
   */
  isRecentEventsLoading?: boolean;

  /**
   * Called when an administrator selects an audit event.
   */
  onSelectEvent?: (event: AdminAuditEvent) => void;

  /**
   * Called when an administrator requests the complete events directory.
   */
  onViewAllEvents?: () => void;

  /**
   * Optional actions displayed alongside the overview heading.
   */
  headerActions?: ReactNode;

  /**
   * Optional actions displayed alongside recent events.
   */
  recentEventsActions?: ReactNode;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminAuditLogOverview({
  statistics,
  recentEvents,
  isStatisticsLoading = false,
  isRecentEventsLoading = false,
  onSelectEvent,
  onViewAllEvents,
  headerActions,
  recentEventsActions,
  className,
}: AdminAuditLogOverviewProps) {
  return (
    <div
      className={cn(
        'flex w-full flex-col gap-6',
        className,
      )}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Overview Header                                                     */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditLogOverviewHeader
        actions={headerActions}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Summary Statistics                                                  */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditLogSummaryCards
        statistics={statistics}
        isLoading={isStatisticsLoading}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Recent Audit Events                                                 */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditLogRecentEvents
        events={recentEvents}
        isLoading={isRecentEventsLoading}
        onSelectEvent={onSelectEvent}
        actions={recentEventsActions}
        onViewAllEvents={onViewAllEvents}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Security Notice                                                     */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditLogAccessNotice />
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditLogOverview;
