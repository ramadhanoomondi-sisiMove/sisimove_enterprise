
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Event Header
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display the audit event name and public identity.
 * - Display event category and source.
 * - Display the event occurrence timestamp.
 * - Provide a consistent header for event details.
 *
 * This component does not fetch or modify audit records.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminAuditEvent,
} from '../../models';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  AdminAuditEventCategoryBadge,
} from './AdminAuditEventCategoryBadge';

import {
  AdminAuditEventSourceBadge,
} from './AdminAuditEventSourceBadge';

import {
  AdminAuditEventTimestamp,
} from './AdminAuditEventTimestamp';


// =============================================================================
// Props
// =============================================================================

export interface AdminAuditEventHeaderProps {
  readonly event: AdminAuditEvent;
  readonly className?: string;
}


// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventHeader({
  event,
  className,
}: AdminAuditEventHeaderProps) {
  return (
    <header
      className={cn(
        'space-y-4',
        className,
      )}
    >
      {/* Event Identity */}
      <div className="min-w-0 space-y-2">
        <p
          className="break-all font-mono text-xs text-[var(--foreground-muted)]"
          aria-label="Audit event public identifier"
        >
          {event.publicId}
        </p>

        <h1 className="break-words text-xl font-semibold text-[var(--foreground)]">
          {event.eventName}
        </h1>
      </div>

      {/* Event Classification */}
      <div
        className="flex flex-wrap items-center gap-2"
        aria-label="Audit event classification"
      >
        <AdminAuditEventCategoryBadge
          category={event.category}
        />

        <AdminAuditEventSourceBadge
          source={event.source}
        />
      </div>

      {/* Event Occurrence */}
      <div>
        <AdminAuditEventTimestamp
          occurredAt={event.occurredAt}
        />
      </div>
    </header>
  );
}


// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventHeader;
