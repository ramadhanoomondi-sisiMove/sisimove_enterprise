/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Log Recent Events
 * -----------------------------------------------------------------------------
 *
 * Displays recent audit activity on the Audit Log overview page.
 *
 * Responsibilities:
 * - Display a heading for recent audit activity.
 * - Display the supplied recent audit events.
 * - Delegate event selection to the parent component.
 * - Support loading and empty states through the event table.
 * - Provide navigation to the complete Audit Log events directory.
 *
 * Design principles:
 * - Presentational component.
 * - No API requests.
 * - No internal state.
 * - No duplicated table implementation.
 * - Uses the safe AdminAuditEvent response model.
 *
 * -------------------------------------------------------------------------- */

import type { ReactNode } from 'react';

import type {
  AdminAuditEvent,
} from '../../models';

import {
  AdminAuditEventTable,
} from '../events/AdminAuditEventTable';

import {
  AdminAuditLogSectionHeader,
} from '../shared/AdminAuditLogSectionHeader';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditLogRecentEventsProps {
  /**
   * Recent audit events supplied by the parent.
   */
  events: readonly AdminAuditEvent[];

  /**
   * Called when an administrator selects an event.
   */
  onSelectEvent?: (event: AdminAuditEvent) => void;

  /**
   * Indicates whether recent events are loading.
   */
  isLoading?: boolean;

  /**
   * Optional action displayed alongside the section heading.
   */
  actions?: ReactNode;

  /**
   * Called when an administrator requests the complete events directory.
   */
  onViewAllEvents?: () => void;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminAuditLogRecentEvents({
  events,
  onSelectEvent,
  isLoading = false,
  actions,
  onViewAllEvents,
  className,
}: AdminAuditLogRecentEventsProps) {
  /**
   * Compose optional heading actions.
   *
   * The parent remains responsible for navigation.
   * This component only exposes the supplied callback.
   */
  const headerActions = (
    <>
      {actions}

      {onViewAllEvents && (
        <button
          type="button"
          onClick={onViewAllEvents}
          className="
            inline-flex items-center justify-center
            rounded-md border border-border
            px-3 py-2 text-sm font-medium
            text-foreground
            transition-colors
            hover:bg-muted
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-ring
            focus-visible:ring-offset-2
          "
        >
          View all events
        </button>
      )}
    </>
  );

  return (
    <section
      aria-labelledby="admin-audit-log-recent-events-heading"
      className={className}
    >
      <AdminAuditLogSectionHeader
        title="Recent Audit Events"
        description="Review the latest recorded platform activity."
        actions={headerActions}
      />

      <div className="mt-4">
        <AdminAuditEventTable
          events={events}
          isLoading={isLoading}
          onSelectEvent={onSelectEvent}
        />
      </div>
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditLogRecentEvents;
