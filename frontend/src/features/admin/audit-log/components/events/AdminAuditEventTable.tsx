
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Event Table
 * -----------------------------------------------------------------------------
 *
 * Displays a paginated collection of audit events.
 *
 * Responsibilities:
 * - Display audit event identification and classification.
 * - Display event source, actor and occurrence timestamp.
 * - Allow the parent component to handle event selection.
 * - Support loading and empty states.
 * - Reuse existing audit event presentation components.
 *
 * Security:
 * - Never displays raw StoredEvent payload.
 * - Never displays unrestricted platform ownership metadata.
 * - Displays only fields available in the safe Audit Event response model.
 *
 * Design principles:
 * - Presentational component.
 * - No API requests.
 * - No internal state.
 * - No pagination logic.
 * - No direct navigation.
 *
 * -----------------------------------------------------------------------------
 */

import {
  Button,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

import type {
  AdminAuditEvent,
} from '../../models';

import {
  AdminAuditEventActor,
} from './AdminAuditEventActor';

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

export interface AdminAuditEventTableProps {
  /**
   * Audit events to display.
   */
  readonly events: readonly AdminAuditEvent[];

  /**
   * Called when an administrator requests to view an event.
   */
  readonly onSelectEvent?: (
    event: AdminAuditEvent,
  ) => void;

  /**
   * Indicates that the event collection is loading.
   */
  readonly isLoading?: boolean;

  /**
   * Optional additional CSS classes.
   */
  readonly className?: string;
}


// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventTable({
  events,
  onSelectEvent,
  isLoading = false,
  className,
}: AdminAuditEventTableProps) {

  // ===========================================================================
  // Loading State
  // ===========================================================================

  if (isLoading) {
    return (
      <div
        className={cn(
          'flex min-h-40 w-full items-center justify-center',
          'rounded-xl border border-[var(--border)]',
          'bg-[var(--surface)] px-6 py-10',
          className,
        )}
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        <span className="text-sm text-[var(--foreground-secondary)]">
          Loading audit events...
        </span>
      </div>
    );
  }


  // ===========================================================================
  // Empty State
  // ===========================================================================

  if (events.length === 0) {
    return (
      <div
        className={cn(
          'flex min-h-40 items-center justify-center',
          'rounded-xl border border-dashed',
          'border-[var(--border)]',
          'bg-[var(--surface)] px-6 py-10 text-center',
          className,
        )}
      >
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            No audit events found
          </p>

          <p className="text-sm text-[var(--foreground-secondary)]">
            Audit events matching the selected filters will appear here.
          </p>
        </div>
      </div>
    );
  }


  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-xl',
        'border border-[var(--border)]',
        'bg-[var(--surface)]',
        className,
      )}
    >
      <div className="w-full overflow-x-auto">

        <table className="w-full min-w-[900px] border-collapse text-left">

          <caption className="sr-only">
            Paginated audit event records
          </caption>


          {/* =================================================================
              Table Header
          ================================================================= */}

          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--background-muted)]">

              <th
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Event
              </th>

              <th
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Category
              </th>

              <th
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Source
              </th>

              <th
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Actor
              </th>

              <th
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Occurred at
              </th>

              {onSelectEvent && (
                <th
                  scope="col"
                  className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
                >
                  Action
                </th>
              )}

            </tr>
          </thead>


          {/* =================================================================
              Table Body
          ================================================================= */}

          <tbody>

            {events.map((event) => (
              <tr
                key={event.publicId}
                className={cn(
                  'border-b border-[var(--border)] last:border-b-0',
                  'transition-colors',
                  'hover:bg-[var(--background-subtle)]',
                )}
              >

                {/* Event Identity */}

                <td className="px-4 py-4">
                  <div className="min-w-0 space-y-1">

                    <p
                      className="max-w-[280px] truncate text-sm font-medium text-[var(--foreground)]"
                      title={event.eventName}
                    >
                      {event.eventName}
                    </p>

                    <p
                      className="max-w-[280px] truncate font-mono text-xs text-[var(--foreground-muted)]"
                      title={event.publicId}
                    >
                      {event.publicId}
                    </p>

                  </div>
                </td>


                {/* Category */}

                <td className="px-4 py-4">
                  <AdminAuditEventCategoryBadge
                    category={event.category}
                  />
                </td>


                {/* Source */}

                <td className="px-4 py-4">
                  <AdminAuditEventSourceBadge
                    source={event.source}
                  />
                </td>


                {/* Actor */}

                <td className="px-4 py-4">
                  <AdminAuditEventActor
                    actorPublicId={event.actorPublicId}
                  />
                </td>


                {/* Occurrence Timestamp */}

                <td className="px-4 py-4">
                  <AdminAuditEventTimestamp
                    occurredAt={event.occurredAt}
                  />
                </td>


                {/* Action */}

                {onSelectEvent && (
                  <td className="px-4 py-4 text-right">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => onSelectEvent(event)}
                      aria-label={`View audit event ${event.publicId}`}
                    >
                      View details
                    </Button>
                  </td>
                )}

              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}


// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventTable;
