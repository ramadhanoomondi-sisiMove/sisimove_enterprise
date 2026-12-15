
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Event Details
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display normalized audit event details.
 * - Display actor and aggregate references.
 * - Display correlation and causation references.
 * - Handle optional values consistently.
 *
 * Security:
 * - Never displays StoredEvent.payload.
 * - Never displays unrestricted ownership metadata.
 * - Displays only fields exposed by AdminAuditEvent.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  ReactNode,
} from 'react';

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
  AdminAuditEventTimestamp,
} from './AdminAuditEventTimestamp';


// =============================================================================
// Props
// =============================================================================

export interface AdminAuditEventDetailsProps {
  readonly event: AdminAuditEvent;
  readonly className?: string;
}


// =============================================================================
// Detail Field
// =============================================================================

interface DetailFieldProps {
  readonly label: string;
  readonly value?: string;
  readonly children?: ReactNode;
  readonly className?: string;
}

function DetailField({
  label,
  value,
  children,
  className,
}: DetailFieldProps) {
  const hasValue =
    Boolean(value?.trim()) ||
    children !== undefined;

  return (
    <div
      className={cn(
        'min-w-0 space-y-1',
        className,
      )}
    >
      <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
        {label}
      </dt>

      <dd className="break-all text-sm text-[var(--foreground)]">
        {children ?? (
          hasValue ? (
            value
          ) : (
            <span className="text-[var(--foreground-muted)]">
              Not available
            </span>
          )
        )}
      </dd>
    </div>
  );
}


// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventDetails({
  event,
  className,
}: AdminAuditEventDetailsProps) {
  return (
    <section
      aria-labelledby="admin-audit-event-details-heading"
      className={cn(
        'space-y-4',
        className,
      )}
    >
      <h2
        id="admin-audit-event-details-heading"
        className="text-base font-semibold text-[var(--foreground)]"
      >
        Event details
      </h2>

      <dl className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">

        {/* Event Identity */}

        <DetailField
          label="Event name"
          value={event.eventName}
        />

        <DetailField
          label="Public ID"
          value={event.publicId}
        />


        {/* Actor */}

        <DetailField label="Actor">
          <AdminAuditEventActor
            actorPublicId={event.actorPublicId}
          />
        </DetailField>


        {/* Aggregate References */}

        <DetailField
          label="Aggregate type"
          value={event.aggregateType}
        />

        <DetailField
          label="Aggregate ID"
          value={event.aggregateId}
        />


        {/* Event Tracing */}

        <DetailField
          label="Correlation ID"
          value={event.correlationId}
        />

        <DetailField
          label="Causation ID"
          value={event.causationId}
        />


        {/* Occurrence */}

        <DetailField label="Occurred at">
          <AdminAuditEventTimestamp
            occurredAt={event.occurredAt}
          />
        </DetailField>

      </dl>
    </section>
  );
}


// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventDetails;
